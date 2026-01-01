'use client';

import { useState } from 'react';

const steps = [
  { id: 'welcome', text: 'Welcome to VeriFarm USSD.\n1. Register New Harvest\n2. Exit', next: { '1': 'cropName', '2': 'exit' } },
  { id: 'cropName', text: 'Enter Crop Name:', next: 'location' },
  { id: 'location', text: 'Enter Farm Location:', next: 'quality' },
  { id: 'quality', text: 'Enter Quality Grade (1=Premium, 2=A, 3=B):', next: { '1': 'confirm', '2': 'confirm', '3': 'confirm' } },
  { id: 'confirm', text: 'Confirm registration?\n1. Yes\n2. No', next: { '1': 'success', '2': 'welcome' } },
  { id: 'success', text: 'Registration successful! Your batch ID is VF-12345. Thank you for using VeriFarm.', next: 'exit' },
  { id: 'exit', text: 'Goodbye!', next: null },
  { id: 'error', text: 'Invalid input. Please try again.', next: 'welcome' }
];

export default function UssdSim() {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [input, setInput] = useState('');
  const [data, setData] = useState<Record<string, string>>({});

  const handleInput = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const stepConfig = steps.find(s => s.id === currentStep);
    if (!stepConfig) return;

    const nextStepId = typeof stepConfig.next === 'string' ? stepConfig.next : stepConfig.next?.[input as keyof typeof stepConfig.next];
    
    if (nextStepId) {
      const newData = { ...data };
      if (currentStep !== 'welcome' && currentStep !== 'confirm') {
        newData[currentStep] = input;
      }
       if (currentStep === 'quality') {
        const qualityMap: Record<string, string> = {'1': 'Premium', '2': 'Grade A', '3': 'Grade B'};
        newData[currentStep] = qualityMap[input] || 'Unknown';
      }
      setData(newData);
      setCurrentStep(nextStepId);
    } else if (stepConfig.next === null) {
        // end
    } else {
      setCurrentStep('error');
    }
    setInput('');
  };

  const stepText = steps.find(s => s.id === currentStep)?.text || '';
  const isEnd = !steps.find(s => s.id === currentStep)?.next;

  return (
    <div>
      <pre className="whitespace-pre-wrap">
        {stepText}
      </pre>
      {!isEnd && (
        <form onSubmit={handleInput} className="mt-4 flex">
          <span className="text-green-400 mr-2">&gt;</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-transparent border-none text-green-400 focus:ring-0 w-full outline-none"
            autoFocus
            onFocus={(e) => e.target.select()}
          />
        </form>
      )}
    </div>
  );
}
