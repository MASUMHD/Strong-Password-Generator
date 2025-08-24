/* eslint-disable no-unused-vars */
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaJs, FaNodeJs, FaUserShield } from "react-icons/fa";
import { Copy, Check, RefreshCw, Shield, Eye, EyeOff, Zap } from "lucide-react";
import Hello from "./Hello";
import { GrReactjs } from "react-icons/gr";
function randomInt(max) {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  return array[0] % max;
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUM = "0123456789";
const SYM = "!@#$%^&*()_+{}[]:;<>,.?/~-";
const AMBIGUOUS = "Il1O0|`'\"(){}[]<>";

function calcEntropy(len, charsetSize) {
  if (!len || !charsetSize) return 0;
  return len * Math.log2(charsetSize);
}

function strengthLabel(bits) {
  if (bits >= 128) return { label: "Ultra", color: "bg-emerald-500" };
  if (bits >= 100) return { label: "Excellent", color: "bg-green-500" };
  if (bits >= 80) return { label: "Strong", color: "bg-lime-500" };
  if (bits >= 60) return { label: "Good", color: "bg-yellow-500" };
  if (bits >= 40) return { label: "Fair", color: "bg-orange-500" };
  return { label: "Weak", color: "bg-red-500" };
}

export default function App() {
  const [length, setLength] = useState(16);
  const [useLower, setUseLower] = useState(true);
  const [useUpper, setUseUpper] = useState(true);
  const [useNum, setUseNum] = useState(true);
  const [useSym, setUseSym] = useState(true);
  const [avoidAmbiguous, setAvoidAmbiguous] = useState(true);
  const [allowSpaces, setAllowSpaces] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);
  const [reveal, setReveal] = useState(false);

  const inputRef = useRef(null);

  const charset = useMemo(() => {
    let set = "";
    if (useLower) set += LOWER;
    if (useUpper) set += UPPER;
    if (useNum) set += NUM;
    if (useSym) set += SYM;
    if (allowSpaces) set += " ";
    if (avoidAmbiguous)
      set = [...set].filter((c) => !AMBIGUOUS.includes(c)).join("");
    return set;
  }, [useLower, useUpper, useNum, useSym, avoidAmbiguous, allowSpaces]);

  const bits = useMemo(
    () => Math.floor(calcEntropy(length, new Set(charset).size)),
    [length, charset]
  );
  const sInfo = strengthLabel(bits);

  function generate() {
    const selectedSets = [];
    if (useLower) selectedSets.push(LOWER);
    if (useUpper) selectedSets.push(UPPER);
    if (useNum) selectedSets.push(NUM);
    if (useSym) selectedSets.push(SYM);
    if (allowSpaces) selectedSets.push(" ");

    let baseSet = charset;
    if (!baseSet) baseSet = LOWER;

    const result = [];
    selectedSets.forEach((set) => {
      const pool = avoidAmbiguous
        ? [...set].filter((c) => !AMBIGUOUS.includes(c)).join("")
        : set;
      result.push(pool[randomInt(pool.length)]);
    });

    for (let i = result.length; i < length; i++) {
      result.push(baseSet[randomInt(baseSet.length)]);
    }

    shuffleArray(result);
    setPassword(result.join(""));
    setCopied(false);
  }

  function copyToClipboard() {
    if (!password) return;
    navigator.clipboard.writeText(password).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  }

  useEffect(() => {
    generate();
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Animated background */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="absolute -inset-40 blur-3xl"
          animate={{
            background: [
              "radial-gradient(60% 60% at 20% 20%, rgba(99,102,241,0.25), transparent 60%), radial-gradient(60% 60% at 80% 20%, rgba(236,72,153,0.25), transparent 60%), radial-gradient(60% 60% at 50% 80%, rgba(16,185,129,0.25), transparent 60%)",
              "radial-gradient(60% 60% at 15% 25%, rgba(99,102,241,0.25), transparent 60%), radial-gradient(60% 60% at 75% 25%, rgba(236,72,153,0.25), transparent 60%), radial-gradient(60% 60% at 60% 75%, rgba(16,185,129,0.25), transparent 60%)",
            ],
          }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="sticky top-0 z-50 backdrop-blur-md border-b border-white/10 py-6 px-6 flex items-center gap-3 text-center justify-center"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/60 ring-1 ring-white/10">
          <Shield className="h-5 w-5 text-indigo-400" />
        </div>
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl text-slate-100">
          Ultra Strong Password Generator
        </h1>
      </motion.header>

      <main className="relative mx-auto grid max-w-6xl place-items-start px-4 py-10 sm:py-16 sm:grid-cols-12 gap-8">
        {/* Owner Card */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="col-span-9 md:col-span-3 sticky flex mx-auto top-28"
        >
          <div className="bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-slate-900/90 rounded-2xl border border-white/10 p-6 flex flex-col items-center shadow-2xl backdrop-blur-md hover:scale-105 transition-transform duration-500 ease-in-out ">
            <div className="flex items-center justify-center rounded-full bg-green-500/20 p-4 mb-4">
              <FaUserShield className="text-green-500 text-6xl" />
            </div>
            <h2 className="text-xl font-bold tracking-wide text-center mb-1">
              <span className="text-gray-300">MD </span>
              <span className="text-green-500">MASUM </span>
              <span className="text-gray-300">BILLAH</span>
            </h2>
            <p className="text-sm text-slate-400 text-center mb-2">
              Frontend & MERN Stack Developer
            </p>
            <div className="flex gap-3 mt-2 ">
              {/* <span className="px-3 py-1 text-xs bg-green-500/20 text-green-400 rounded-full">
                React.js
              </span>
              <span className="px-3 py-1 text-xs bg-indigo-500/20 text-indigo-400 rounded-full">
                Node.js
              </span> */}
              <span className="px-2 py-2 text-xs bg-green-500/20 text-green-400 rounded-full">
                <GrReactjs size={20} />
              </span>
              <span className="px-2 py-2 text-xs bg-indigo-500/20 text-indigo-400 rounded-full">
                <FaNodeJs size={20} />
              </span>
              <span className="px-2 py-2 text-xs bg-yellow-500/20 text-yellow-400 rounded-full">
                <FaJs size={20} />
              </span>
            </div>
          </div>
        </motion.div>

        {/* Generator + Side Card */}
        <div className="col-span-9 grid gap-6 sm:grid-cols-12">
          {/* Generator */}
          <motion.div
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="sm:col-span-8 "
          >
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-2xl backdrop-blur-xl hover:scale-105 transition-transform duration-500 ease-in-out">
              {/* Password Input */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex-1">
                  <label className="text-xs text-slate-400">
                    Generated Password
                  </label>

                  <div className="mb-1 flex flex-col gap-2">
                    <div className="flex-1">
                      <div className="mt-1 flex items-center gap-2">
                        <input
                          ref={inputRef}
                          type={reveal ? "text" : "password"}
                          readOnly
                          value={password}
                          className="w-full rounded-xl border border-white/10 bg-slate-800/70 px-3 py-3 font-mono text-sm tracking-wider outline-none ring-0 focus:border-indigo-400/40"
                        />
                        <button
                          onClick={() => setReveal((v) => !v)}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-800/70 transition hover:border-white/20 hover:bg-slate-800"
                        >
                          {reveal ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                        <button
                          onClick={copyToClipboard}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-800/70 transition hover:border-white/20 hover:bg-slate-800"
                        >
                          {copied ? (
                            <Check className="h-5 w-5" />
                          ) : (
                            <Copy className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={generate}
                      className="w-full inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/10 font-medium transition hover:bg-indigo-500/20"
                    >
                      <RefreshCw className="h-4 w-4" /> Generate
                    </button>
                  </div>
                </div>
              </div>

              {/* Strength */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Strength</span>
                  <span className="font-medium text-slate-200">
                    {sInfo.label} • {bits} bits
                  </span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-white/10">
                  <motion.div
                    className={`h-2 rounded-full ${sInfo.color}`}
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min(
                        100,
                        Math.floor((bits / 128) * 100)
                      )}%`,
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  />
                </div>
              </div>

              {/* Length */}
              <div className="mb-2">
                <div className="flex items-center justify-between text-xs">
                  <label className="text-slate-400">Length</label>
                  <span className="font-medium text-slate-200">{length}</span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={64}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="range range-primary mt-2 w-full cursor-pointer accent-indigo-400"
                />
                <div className="mt-1 text-[10px] text-slate-400">
                  Tip: 16+ is recommended; 24–32 for high value accounts.
                </div>
              </div>

              {/* Options */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Toggle
                  label="Lowercase"
                  checked={useLower}
                  onChange={setUseLower}
                />
                <Toggle
                  label="Uppercase"
                  checked={useUpper}
                  onChange={setUseUpper}
                />
                <Toggle label="Numbers" checked={useNum} onChange={setUseNum} />
                <Toggle label="Symbols" checked={useSym} onChange={setUseSym} />
                <Toggle
                  label="Avoid ambiguous"
                  checked={avoidAmbiguous}
                  onChange={setAvoidAmbiguous}
                />
                <Toggle
                  label="Allow spaces"
                  checked={allowSpaces}
                  onChange={setAllowSpaces}
                />
              </div>
            </div>
          </motion.div>

          {/* Side Card */}
          <motion.div
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="sm:col-span-4 "
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-xl hover:scale-105 transition-transform duration-500 ease-in-out">
              <div className="mb-3 flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <h3 className="text-sm font-semibold">Best Practices</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>• Use a different password for every site.</li>
                <li>• 2FA/MFA wherever possible.</li>
                <li>• Prefer 16–24+ length with symbols.</li>
                <li>• Store in a trusted password manager.</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Copied toast */}
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              className="fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-slate-800/90 px-4 py-2 text-sm backdrop-blur"
            >
              Copied to Clipboard ✔
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24">
        <Particles />
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`group flex items-center justify-between rounded-xl border px-3 py-3 transition ${
        checked
          ? "border-indigo-400/30 bg-indigo-500/10 text-slate-100 hover:bg-indigo-500/20"
          : "border-white/10 bg-slate-800/60 text-slate-300 hover:border-white/20 hover:bg-slate-800"
      }`}
      type="button"
    >
      <span className="text-sm">{label}</span>
      <span
        className={`inline-flex h-6 w-10 items-center rounded-full p-0.5 transition ${
          checked ? "bg-indigo-500/60" : "bg-white/10"
        }`}
      >
        <span
          className={`h-5 w-5 rounded-full bg-white transition ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
}

function Particles() {
  const dots = new Array(35).fill(0); // increased particles
  return (
    <div className="relative h-full w-full">
      {dots.map((_, i) => {
        const delay = Math.random() * 2; // random start delay
        const duration = 3 + Math.random() * 2; // duration 3-5 seconds
        const xOffset = (i % 2 === 0 ? 1 : -1) * (10 + Math.random() * 20); // random horizontal drift

        return (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-white/60"
            style={{ left: `${(i * 100) / dots.length}%` }}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: [0, 1, 0],
              y: [20, -60 - Math.random() * 40, -80 - Math.random() * 40], // random vertical range
              x: [0, xOffset],
            }}
            transition={{
              repeat: Infinity,
              duration: duration,
              delay: delay,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}
