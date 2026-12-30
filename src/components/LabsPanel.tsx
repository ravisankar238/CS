import { useMemo, useState } from 'react'
import { Cpu, Network } from 'lucide-react'

function intToIp(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join('.')
}

export function LabsPanel() {
  // IPv4 Subnet Calculator state
  const [ip, setIp] = useState('192.168.10.45')
  const [cidr, setCidr] = useState(26)

  const subnet = useMemo(() => {
    const parts = ip.trim().split('.').map(Number)
    if (
      parts.length !== 4 ||
      parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)
    ) {
      return null
    }
    const ipInt =
      ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0
    const mask = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0
    const network = (ipInt & mask) >>> 0
    const broadcast = (network | (~mask >>> 0)) >>> 0
    const totalHosts = Math.pow(2, 32 - cidr)
    const usableHosts = cidr >= 31 ? totalHosts : Math.max(0, totalHosts - 2)
    return {
      mask: intToIp(mask),
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      firstHost: cidr >= 31 ? intToIp(network) : intToIp(network + 1),
      lastHost: cidr >= 31 ? intToIp(broadcast) : intToIp(broadcast - 1),
      totalHosts,
      usableHosts,
    }
  }, [ip, cidr])

  // Cache & AMAT Calculator state
  const [addrBits, setAddrBits] = useState(32)
  const [cacheKB, setCacheKB] = useState(64)
  const [blockBytes, setBlockBytes] = useState(64)
  const [assoc, setAssoc] = useState(4)
  const [hitRate, setHitRate] = useState(95)
  const [tc, setTc] = useState(2)
  const [tm, setTm] = useState(50)

  const cache = useMemo(() => {
    const offsetBits = Math.max(0, Math.round(Math.log2(blockBytes)))
    const totalBlocks = (cacheKB * 1024) / blockBytes
    const numSets = Math.max(1, totalBlocks / assoc)
    const indexBits = Math.max(0, Math.round(Math.log2(numSets)))
    const tagBits = Math.max(0, addrBits - indexBits - offsetBits)
    const h = Math.min(1, Math.max(0, hitRate / 100))
    const amat = h * tc + (1 - h) * (tc + tm)
    return { offsetBits, indexBits, tagBits, numSets, amat }
  }, [addrBits, cacheKB, blockBytes, assoc, hitRate, tc, tm])

  return (
    <section className="labs-grid">
      <article className="lab-card">
        <div className="lab-title">
          <Network size={18} />
          <div>
            <h3>IPv4 CIDR Subnetting Lab</h3>
            <p>Instant network, broadcast, mask, and usable host counts.</p>
          </div>
        </div>

        <div className="lab-inputs">
          <label>
            IPv4 Address
            <input
              type="text"
              value={ip}
              onChange={(e) => setIp(e.target.value)}
              placeholder="192.168.10.45"
            />
          </label>
          <label>
            Prefix Length (/{cidr})
            <input
              type="range"
              min={8}
              max={32}
              value={cidr}
              onChange={(e) => setCidr(Number(e.target.value))}
            />
          </label>
        </div>

        {subnet ? (
          <div className="lab-results">
            <div><span>Subnet Mask</span><strong>{subnet.mask}</strong></div>
            <div><span>Network ID</span><strong>{subnet.network}</strong></div>
            <div><span>Broadcast</span><strong>{subnet.broadcast}</strong></div>
            <div><span>Usable Range</span><strong>{subnet.firstHost} – {subnet.lastHost}</strong></div>
            <div><span>Total Addresses</span><strong>{subnet.totalHosts.toLocaleString()}</strong></div>
            <div><span>Usable Hosts</span><strong>{subnet.usableHosts.toLocaleString()}</strong></div>
          </div>
        ) : (
          <p className="lab-error">Enter a valid IPv4 address (e.g. 192.168.10.45).</p>
        )}
      </article>

      <article className="lab-card">
        <div className="lab-title">
          <Cpu size={18} />
          <div>
            <h3>Cache Address &amp; AMAT Lab</h3>
            <p>Compute Tag / Index / Offset bits and Average Memory Access Time.</p>
          </div>
        </div>

        <div className="lab-inputs two-col">
          <label>
            Address Bits
            <input type="number" min={8} max={64} value={addrBits} onChange={(e) => setAddrBits(Number(e.target.value) || 32)} />
          </label>
          <label>
            Cache Size (KB)
            <select value={cacheKB} onChange={(e) => setCacheKB(Number(e.target.value))}>
              {[4, 8, 16, 32, 64, 128, 256, 512].map((v) => (
                <option key={v} value={v}>{v} KB</option>
              ))}
            </select>
          </label>
          <label>
            Block Size (Bytes)
            <select value={blockBytes} onChange={(e) => setBlockBytes(Number(e.target.value))}>
              {[16, 32, 64, 128, 256].map((v) => (
                <option key={v} value={v}>{v} B</option>
              ))}
            </select>
          </label>
          <label>
            Associativity (k-way)
            <select value={assoc} onChange={(e) => setAssoc(Number(e.target.value))}>
              {[1, 2, 4, 8, 16].map((v) => (
                <option key={v} value={v}>{v === 1 ? 'Direct (1)' : `${v}-way`}</option>
              ))}
            </select>
          </label>
          <label>
            Hit Rate (%)
            <input type="number" min={0} max={100} value={hitRate} onChange={(e) => setHitRate(Number(e.target.value))} />
          </label>
          <label>
            Cache / Mem (ns)
            <div className="inline-pair">
              <input type="number" min={0} value={tc} onChange={(e) => setTc(Number(e.target.value))} aria-label="Cache time ns" />
              <input type="number" min={0} value={tm} onChange={(e) => setTm(Number(e.target.value))} aria-label="Memory penalty ns" />
            </div>
          </label>
        </div>

        <div className="bit-split" aria-label="Address bit split">
          <div className="bit-seg tag">Tag: {cache.tagBits}b</div>
          <div className="bit-seg index">Index: {cache.indexBits}b</div>
          <div className="bit-seg offset">Offset: {cache.offsetBits}b</div>
        </div>

        <div className="lab-results">
          <div><span>Number of Sets</span><strong>{cache.numSets.toLocaleString()}</strong></div>
          <div><span>AMAT (ns)</span><strong>{cache.amat.toFixed(2)} ns</strong></div>
        </div>
      </article>
    </section>
  )
}
