import DiagnoseForm from "@/components/DiagnoseForm";

export default function DiagnosePage() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] px-4 py-12">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">Crop Disease Diagnosis</h1>
            <p className="mt-4 text-lg leading-8 text-foreground/80">
                Upload a photo of a plant to get an AI-powered health analysis and diagnosis.
            </p>
        </div>
        <DiagnoseForm />
    </div>
  );
}
