"use client";
import { useState } from "react";
import { generatePassword, pxToRem, formatJSON } from "@/lib/utils";

export default function Home() {
  const [activeTab, setActiveTab] = useState("pass"); // "pass" oder "conv oder job"
  const [password, setPassword] = useState("GENERIEREN...");
  const [px, setPx] = useState<number>(16);
  const [jsonInput, setJsonInput] = useState("");
  const [jsonOutput, setJsonOutput] = useState("");

  return (
    <main className="min-h-screen bg-black text-emerald-500 font-mono flex items-center justify-center p-4">
      <div className="w-full max-w-md border border-emerald-500/30 p-6 rounded-3xl bg-zinc-950 shadow-2xl">
        
        {/* TAB NAVIGATION */}
        <div className="flex gap-2 mb-8 bg-black p-1 rounded-xl border border-emerald-900/30">
          <button 
            onClick={() => setActiveTab("pass")}
            className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all ${activeTab === "pass" ? "bg-emerald-500 text-black" : "text-emerald-800 hover:text-emerald-500"}`}
          >
            PASS_GEN
          </button>
          <button 
            onClick={() => setActiveTab("conv")}
            className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all ${activeTab === "conv" ? "bg-emerald-500 text-black" : "text-emerald-800 hover:text-emerald-500"}`}
          >
            PX_TO_REM
          </button>
          <button 
            onClick={() => setActiveTab("json")}
            className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all ${activeTab === "json" ? "bg-emerald-500 text-black" : "text-emerald-800 hover:text-emerald-500"}`}
          >
            JSON_FORMAT
          </button>
        </div>

        {/* TOOL 1: PASSWORD GENERATOR */}
        {activeTab === "pass" && (
          <div className="animate-in fade-in duration-500">
            <h2 className="text-xs mb-4 text-emerald-800 uppercase tracking-widest">&#x1F512; Password_Generator</h2>
            <div className="bg-black border border-emerald-500/20 p-6 mb-4 rounded-xl break-all text-center text-lg">
              {password}
            </div>
            <button 
              onClick={() => setPassword(generatePassword(16))}
              className="w-full bg-emerald-500 text-black py-4 rounded-xl font-black hover:shadow-[0_0_20px_#10b981]"
            >
              EXECUTE_GEN
            </button>
          </div>
        )}

        {/* TOOL 2: UNIT CONVERTER */}
        {activeTab === "conv" && (
          <div className="animate-in fade-in duration-500">
            <h2 className="text-xs mb-4 text-emerald-800 uppercase tracking-widest">&#x1F68F; PX_to_REM_Converter</h2>
            <div className="space-y-4">
              <input 
                type="number"
                value={px}
                onChange={(e) => setPx(Number(e.target.value))}
                className="w-full bg-black border border-emerald-500/20 p-4 rounded-xl outline-none focus:border-emerald-500"
                placeholder="Enter Pixel..."
              />
              <div className="text-center p-6 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
                <span className="text-3xl font-black">{pxToRem(px)}</span>
                <span className="ml-2 text-emerald-800">REM</span>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 3: JSON FORMATTER */}
        {activeTab === "json" && (
          <div className="animate-in fade-in duration-500">
            <h2 className="text-xs mb-4 text-emerald-800 uppercase tracking-widest">&#x1F4DC; JSON_Formatter</h2>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className="w-full h-32 bg-black border border-emerald-500/20 p-4 rounded-xl outline-none focus:border-emerald-500 mb-4"
              placeholder="Enter raw JSON here..."
            />
            <button
              onClick={() => setJsonOutput(formatJSON(jsonInput))}
              className="w-full bg-emerald-500 text-black py-3 rounded-xl font-black hover:bg-emerald-400"
            >
              FORMAT_JSON
            </button>
            {jsonOutput && (
              <pre className="bg-black/50 border border-emerald-900/50 p-4 rounded-xl overflow-x-auto text-[10px] text-emerald-300 leading-tight">
        {jsonOutput}
      </pre>
            )}
          </div>
        )}

        <p className="text-[9px] text-emerald-900 mt-8 text-center tracking-tighter uppercase">
          Dev_Toolbox v1.0 // Secured_Node
        </p>
      </div>
    </main>
  );
}
