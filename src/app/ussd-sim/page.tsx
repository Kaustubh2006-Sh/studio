import UssdSim from "@/components/UssdSim";

export default function UssdSimPage() {
  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center font-mono text-green-400 p-4">
        <div className="w-full max-w-md border-2 border-green-700/50 bg-black/50 p-6 rounded-lg shadow-2xl shadow-green-500/10">
            <UssdSim />
        </div>
    </div>
  )
}
