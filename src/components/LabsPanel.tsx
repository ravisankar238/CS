import { useMemo, useState } from 'react'
import { Binary, Cpu, Gauge, Network, ShieldCheck } from 'lucide-react'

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

  // OS Deadlock-Free Resources state
  const [maxNeedsStr, setMaxNeedsStr] = useState('3, 4, 2')
  const deadlock = useMemo(() => {
    const nums = maxNeedsStr
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n >= 1)
    if (nums.length === 0) return null
    const parts = nums.map((n) => n - 1)
    const minRes = parts.reduce((a, b) => a + b, 0) + 1
    return {
      count: nums.length,
      minRes,
      steps: `(${parts.join(' + ')}) + 1 = ${minRes}`,
    }
  }, [maxNeedsStr])

  // CN Stop-and-Wait / Window Solver state
  const [bwMbps, setBwMbps] = useState(10)
  const [frameBytes, setFrameBytes] = useState(1000)
  const [tPropMs, setTPropMs] = useState(1)
  const cn = useMemo(() => {
    const tTransMs = ((frameBytes * 8) / (bwMbps * 1e6)) * 1000
    const a = tTransMs > 0 ? tPropMs / tTransMs : 0
    const efficiency = (1 / (1 + 2 * a)) * 100
    const optWindow = Math.ceil(1 + 2 * a)
    const seqBitsGbn = Math.ceil(Math.log2(optWindow + 1))
    const csmaMinBytes = (2 * (tPropMs / 1000) * (bwMbps * 1e6)) / 8
    return { tTransMs, a, efficiency, optWindow, seqBitsGbn, csmaMinBytes }
  }, [bwMbps, frameBytes, tPropMs])

  // Number Base & 2's Complement state
  const [decVal, setDecVal] = useState(-13)
  const [bitWidth, setBitWidth] = useState(8)
  const numConv = useMemo(() => {
    const min = -Math.pow(2, bitWidth - 1)
    const max = Math.pow(2, bitWidth - 1) - 1
    const overflow = decVal < min || decVal > max
    const mask = (1 << bitWidth) - 1
    const twosComp = ((decVal >>> 0) & mask).toString(2).padStart(bitWidth, '0')
    return {
      min,
      max,
      overflow,
      twosComp,
      hex: ((decVal >>> 0) & mask).toString(16).toUpperCase(),
      oct: ((decVal >>> 0) & mask).toString(8),
    }
  }, [decVal, bitWidth])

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

      <article className="lab-card">
        <div className="lab-title">
          <ShieldCheck size={18} />
          <div>
            <h3>Deadlock-Free Resource Solver</h3>
            <p>Shortcut: R_min = sum(M_i - 1) + 1 for OS problems.</p>
          </div>
        </div>
        <div className="lab-inputs">
          <label>
            Max Resources Needed per Process (comma-separated)
            <input
              type="text"
              value={maxNeedsStr}
              onChange={(e) => setMaxNeedsStr(e.target.value)}
              placeholder="3, 4, 2"
            />
          </label>
        </div>
        {deadlock ? (
          <div className="lab-results">
            <div><span>Processes</span><strong>{deadlock.count}</strong></div>
            <div><span>Min Resources</span><strong>{deadlock.minRes}</strong></div>
            <div style={{ gridColumn: '1 / -1' }}>
              <span>Shortcut Steps</span>
              <strong>{deadlock.steps}</strong>
            </div>
          </div>
        ) : (
          <p className="lab-error">Enter positive integers separated by commas (e.g. 3, 4, 2).</p>
        )}
      </article>

      <article className="lab-card">
        <div className="lab-title">
          <Gauge size={18} />
          <div>
            <h3>CN Efficiency &amp; Window Solver</h3>
            <p>Handles Mbps ↔ Bytes conversion automatically.</p>
          </div>
        </div>
        <div className="lab-inputs two-col">
          <label>
            Bandwidth (Mbps)
            <input type="number" min={0.1} step={0.1} value={bwMbps} onChange={(e) => setBwMbps(Number(e.target.value) || 1)} />
          </label>
          <label>
            Frame Size (Bytes)
            <input type="number" min={1} value={frameBytes} onChange={(e) => setFrameBytes(Number(e.target.value) || 1)} />
          </label>
          <label style={{ gridColumn: '1 / -1' }}>
            Propagation Delay T_prop (ms)
            <input type="number" min={0} step={0.1} value={tPropMs} onChange={(e) => setTPropMs(Number(e.target.value))} />
          </label>
        </div>
        <div className="lab-results">
          <div><span>T_trans</span><strong>{cn.tTransMs.toFixed(3)} ms</strong></div>
          <div><span>a = T_prop / T_trans</span><strong>{cn.a.toFixed(3)}</strong></div>
          <div><span>Stop &amp; Wait η</span><strong>{cn.efficiency.toFixed(2)}%</strong></div>
          <div><span>Optimal Window</span><strong>{cn.optWindow} frames</strong></div>
          <div><span>GBN Seq Bits</span><strong>{cn.seqBitsGbn} bits</strong></div>
          <div><span>CSMA/CD Min Frame</span><strong>{Math.ceil(cn.csmaMinBytes)} B</strong></div>
        </div>
      </article>

      <article className="lab-card">
        <div className="lab-title">
          <Binary size={18} />
          <div>
            <h3>2’s Complement &amp; Base Converter</h3>
            <p>Quick check for Digital Logic signed range &amp; overflow.</p>
          </div>
        </div>
        <div className="lab-inputs two-col">
          <label>
            Decimal Integer
            <input type="number" value={decVal} onChange={(e) => setDecVal(Number(e.target.value) || 0)} />
          </label>
          <label>
            Bit Width
            <select value={bitWidth} onChange={(e) => setBitWidth(Number(e.target.value))}>
              {[4, 8, 12, 16].map((b) => (
                <option key={b} value={b}>{b}-bit</option>
              ))}
            </select>
          </label>
        </div>
        <div className="lab-results">
          <div style={{ gridColumn: '1 / -1' }}>
            <span>2’s Complement ({bitWidth}-bit)</span>
            <strong>{numConv.twosComp}</strong>
          </div>
          <div><span>Hex / Octal</span><strong>0x{numConv.hex} / 0o{numConv.oct}</strong></div>
          <div>
            <span>Signed Range</span>
            <strong>[{numConv.min}, {numConv.max}]{numConv.overflow ? ' ⚠' : ''}</strong>
          </div>
        </div>
      </article>
    </section>
  )
}
