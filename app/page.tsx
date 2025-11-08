"use client"
import {
  CheckCircle2,
  TrendingUp,
  Shield,
  Code2,
  Lock,
  Zap,
  Trophy,
  Gauge,
  Target,
  GitBranch,
  BarChart3,
  Verified,
  Cpu,
  Eye,
  AlertCircle,
  CheckCheck,
  Flame,
  Sparkles,
} from "lucide-react"

export default function AuditPage() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-primary/8 via-accent/3 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-tr from-secondary/6 via-primary/3 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/3 w-72 h-72 bg-gradient-to-br from-accent/6 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="relative border-b border-primary/20 bg-gradient-to-b from-card/60 to-card/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-start justify-between gap-6 mb-8">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/40 to-accent/30 flex items-center justify-center border-2 border-primary/60 glow-effect shadow-lg">
                  <Shield className="w-8 h-8 text-primary" strokeWidth={2} />
                </div>
                <div>
                  <h1 className="text-5xl font-black tracking-tight text-foreground">
                    <span className="text-primary">CromaChain</span> Audit Report
                  </h1>
                  <p className="text-sm text-accent font-bold uppercase tracking-widest mt-1">Security Assessment</p>
                </div>
              </div>
              <p className="text-base text-muted-foreground flex items-center gap-2 ml-18 font-medium">
                <Verified className="w-5 h-5 text-primary" />
                $CRM Token Smart Contract Security Assessment - Solidity 0.8.x
              </p>
            </div>
            <div className="bg-gradient-to-br from-secondary/15 to-secondary/5 cyber-border-secondary rounded-xl px-6 py-4 text-center min-w-max">
              <div className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-bold">Audit Status</div>
              <div className="flex items-center gap-2 justify-center mb-2">
                <Zap className="w-5 h-5 text-primary animate-pulse" />
                <span className="text-lg font-black text-primary">PASSED</span>
              </div>
              <div className="text-xs text-accent font-bold">Low Risk • Verified</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Risk Level", value: "Low", icon: AlertCircle, color: "primary" },
              { label: "Score", value: "9.3/10", icon: Trophy, color: "accent" },
              { label: "Network", value: "Ethereum", icon: GitBranch, color: "secondary" },
            ].map((stat, idx) => {
              const Icon = stat.icon
              const colorClass =
                stat.color === "primary" ? "text-primary" : stat.color === "accent" ? "text-accent" : "text-secondary"
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 px-4 py-2 bg-card/30 cyber-border rounded-lg group hover:bg-card/50 transition-all"
                >
                  <Icon className={`w-4 h-4 ${colorClass}`} strokeWidth={2} />
                  <div>
                    <div className="text-xs text-muted-foreground font-bold">{stat.label}</div>
                    <div className={`text-sm font-black ${colorClass}`}>{stat.value}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-12 space-y-10 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Overall Score Card */}
          <div className="group cyber-border rounded-xl bg-gradient-to-br from-card/80 to-card/40 p-7 hover:shadow-2xl hover:shadow-primary/15 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-5">
              <div className="space-y-2">
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Security Score</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/60 group-hover:bg-primary/30 transition-all">
                <Trophy className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-baseline gap-1">
                <div className="text-6xl font-black text-primary">9.3</div>
                <div className="text-base text-muted-foreground font-bold">/10</div>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-2 bg-primary/15 border border-primary/50 rounded-lg group-hover:bg-primary/20 transition-all">
                <Zap className="w-4 h-4 text-primary" strokeWidth={2} />
                <span className="text-xs font-black text-primary uppercase tracking-wide">Low Risk</span>
              </div>
              <div className="pt-2 h-3 bg-muted rounded-full overflow-hidden border border-primary/25">
                <div className="h-full bg-gradient-to-r from-primary to-primary w-[93%] rounded-full" />
              </div>
            </div>
          </div>

          {/* Compiler Version Card */}
          <div className="group cyber-border rounded-xl bg-gradient-to-br from-card/80 to-card/40 p-7 hover:shadow-2xl hover:shadow-accent/15 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-5">
              <div className="space-y-2">
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Compiler</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-accent/25 flex items-center justify-center border border-accent/60 group-hover:bg-accent/35 transition-all">
                <Code2 className="w-5 h-5 text-accent" strokeWidth={2} />
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-2xl font-black text-foreground font-mono tracking-tight">Solidity 0.8.x</div>
              <p className="text-sm text-muted-foreground font-semibold">Auto overflow protection</p>
              <div className="inline-block px-3 py-1.5 bg-accent/20 border border-accent/60 rounded-lg text-xs font-black text-accent uppercase tracking-wide">
                Optimized
              </div>
            </div>
          </div>

          {/* Network Card */}
          <div className="group cyber-border rounded-xl bg-gradient-to-br from-card/80 to-card/40 p-7 hover:shadow-2xl hover:shadow-primary/15 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-5">
              <div className="space-y-2">
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Network</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/60 group-hover:bg-primary/30 transition-all">
                <GitBranch className="w-5 h-5 text-primary" strokeWidth={2} />
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-2xl font-black text-foreground">Ethereum</div>
              <p className="text-sm text-muted-foreground font-semibold">Mainnet Deployment</p>
              <div className="inline-block px-3 py-1.5 bg-primary/15 border border-primary/50 rounded-lg text-xs font-black text-primary uppercase tracking-wide">
                Layer 1
              </div>
            </div>
          </div>

          {/* Audit Date Card */}
          <div className="group cyber-border rounded-xl bg-gradient-to-br from-card/80 to-card/40 p-7 hover:shadow-2xl hover:shadow-secondary/15 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-start justify-between mb-5">
              <div className="space-y-2">
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Audit Date</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-secondary/25 flex items-center justify-center border border-secondary/60 group-hover:bg-secondary/35 transition-all">
                <Eye className="w-5 h-5 text-secondary" strokeWidth={2} />
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-2xl font-black text-foreground">November 2025</div>
              <p className="text-sm text-muted-foreground font-semibold">CromaChain Division</p>
              <div className="inline-block px-3 py-1.5 bg-secondary/15 border border-secondary/50 rounded-lg text-xs font-black text-secondary uppercase tracking-wide">
                Latest
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1 h-10 rounded-full bg-gradient-to-b from-primary to-accent"></div>
            <h2 className="text-4xl font-black text-foreground flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/50">
                <Gauge className="w-6 h-6 text-primary" strokeWidth={2} />
              </div>
              Audit Categories
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {auditCategories.map((category) => (
              <div
                key={category.id}
                className="group cyber-border rounded-xl bg-gradient-to-br from-card/80 to-card/40 p-7 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-accent" />
                      <h3 className="text-xl font-black text-foreground">{category.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed font-medium">{category.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 ml-4 flex-shrink-0">
                    <div className="flex items-baseline gap-1">
                      <div className="text-4xl font-black text-primary">{category.score}</div>
                      <span className="text-xs text-muted-foreground font-bold">/10</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 pt-4 border-t border-primary/20">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-bold uppercase tracking-wide">Weight</span>
                    <span className="font-black text-primary">
                      {category.weight} ({category.weighted})
                    </span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden border border-primary/20">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-primary rounded-full transition-all duration-1000"
                      style={{ width: `${category.score * 10}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1 h-10 rounded-full bg-gradient-to-b from-accent to-primary"></div>
            <h2 className="text-4xl font-black text-foreground flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/50">
                <CheckCircle2 className="w-6 h-6 text-primary" strokeWidth={2} />
              </div>
              Key Strengths
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {strengths.map((strength, idx) => (
              <div
                key={idx}
                className="group cyber-border rounded-xl bg-gradient-to-br from-card/80 to-card/40 p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:bg-card/60"
              >
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 pt-1">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary flex items-center justify-center border-2 border-primary/70 flex-shrink-0">
                      <CheckCheck className="w-4 h-4 text-foreground" strokeWidth={3} />
                    </div>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed font-semibold">{strength}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="cyber-border rounded-xl bg-gradient-to-br from-card/80 to-card/40 p-8 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/25 to-primary/10 border-2 border-primary/60 flex items-center justify-center group-hover:bg-primary/35 transition-all">
                <Lock className="w-6 h-6 text-primary" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-black text-foreground">Framework & Security</h3>
            </div>
            <div className="space-y-5">
              {[
                { label: "Framework", value: "OpenZeppelin ERC-20", icon: Cpu },
                { label: "Contract Type", value: "Non-Mintable, Non-Upgradeable", icon: BarChart3 },
                { label: "Supply Type", value: "Fixed & Immutable", icon: Target },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <div
                    key={idx}
                    className="flex justify-between items-center pb-5 border-b border-primary/15 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-primary" strokeWidth={2} />
                      <span className="text-sm text-muted-foreground font-bold uppercase tracking-wide">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-sm font-black text-foreground">{item.value}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="cyber-border-secondary rounded-xl bg-gradient-to-br from-secondary/12 to-secondary/6 border-secondary/40 p-8 hover:shadow-2xl hover:shadow-secondary/10 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary/35 to-secondary/15 border-2 border-secondary/60 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-secondary" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-black text-foreground">Risk Assessment</h3>
            </div>
            <div className="space-y-5">
              {[
                { label: "Risk Classification", value: "Operationally Safe", color: "text-primary" },
                { label: "Vulnerabilities", value: "None Detected", color: "text-primary" },
                { label: "Next Step", value: "Mainnet Integration", color: "text-accent" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center pb-5 border-b border-secondary/15 last:border-0 last:pb-0"
                >
                  <span className="text-sm text-muted-foreground font-bold uppercase tracking-wide">{item.label}</span>
                  <span className={`text-sm font-black ${item.color}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="cyber-border-accent rounded-xl bg-gradient-to-br from-accent/12 to-accent/6 border-accent/50 p-10 hover:shadow-2xl hover:shadow-accent/15 transition-all duration-300">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent/35 to-accent/15 border-2 border-accent/70 flex items-center justify-center">
              <Flame className="w-6 h-6 text-accent" strokeWidth={2.5} />
            </div>
            <h3 className="text-3xl font-black text-foreground">Final Verdict</h3>
          </div>
          <div className="space-y-5">
            {[
              "The $CRM smart contract is secure, efficient, and highly reliable from a code-level perspective.",
              "Adheres to industry standards for ERC-20 tokens with no identifiable risks of manipulation or unauthorized minting.",
              "After external verification (CertiK, Quantstamp, etc.), expected rating: ≈ 9.5 / 10 (Excellent)",
            ].map((point, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1.5">
                  <div className="w-3 h-3 rounded-full bg-accent mt-1"></div>
                </div>
                <p className="text-base text-foreground leading-relaxed font-semibold">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center py-8 border-t border-primary/20">
          <p className="text-sm text-muted-foreground font-bold">
            <span className="text-accent font-black">CromaChain Audit Report</span> • Solidity Security Assessment
          </p>
          <p className="text-xs text-muted-foreground/70 mt-2 font-medium">November 2025 • Smart Contract Analysis</p>
        </div>
      </div>
    </main>
  )
}

const auditCategories = [
  {
    id: 1,
    name: "Security Integrity",
    score: 9.6,
    weight: "40%",
    weighted: "3.84",
    description:
      "Built on Solidity 0.8.x with automatic overflow checks. No tax, fee, or reentrancy vulnerabilities detected.",
  },
  {
    id: 2,
    name: "Access Control & Governance",
    score: 9.3,
    weight: "25%",
    weighted: "2.33",
    description:
      "Standard Ownable from OpenZeppelin. Only owner() and transferOwnership() exist. No balance modification authority.",
  },
  {
    id: 3,
    name: "Code Quality & Design",
    score: 9.3,
    weight: "20%",
    weighted: "1.86",
    description:
      "Simple, modular structure following OpenZeppelin conventions. Not upgradeable — reducing attack surface significantly.",
  },
  {
    id: 4,
    name: "Transparency & Verification",
    score: 8.0,
    weight: "15%",
    weighted: "1.20",
    description: "Listed as Similar Match on Etherscan. Good transparency but not full open-source verified yet.",
  },
]

const strengths = [
  "No tax/fee logic, blacklist, or privileged control mechanisms",
  "Immutable total supply — no mint function accessible to owner",
  "Gas-efficient and optimized for safety via Solidity 0.8+",
  "Built on OpenZeppelin — industry-tested and formally verified base",
  "Fixed ERC-20 standard compliance with no custom logic exploits",
  "Complete separation of concerns with minimal attack vectors",
]
