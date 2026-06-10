import { Minus, Plus, RotateCcw } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import CounterButton from '@/components/CounterButton';

export default function CounterPage() {
  const [count, setCount] = useLocalStorage<number>('counter-app:count', 0);
  const [step, setStep] = useLocalStorage<number>('counter-app:step', 1);

  const increment = () => setCount(count + step);
  const decrement = () => setCount(count - step);
  const reset = () => setCount(0);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 sm:p-10">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-slate-800">Counter</h1>
            <p className="text-slate-500 text-sm mt-1">Tap the buttons to count. Saved automatically.</p>
          </div>

          <div className="flex items-center justify-center my-10">
            <span
              className="text-7xl sm:text-8xl font-black tabular-nums bg-gradient-to-br from-brand to-purple-600 bg-clip-text text-transparent"
              aria-live="polite"
            >
              {count}
            </span>
          </div>

          <div className="flex items-center justify-center gap-4">
            <CounterButton onClick={decrement} variant="secondary" ariaLabel="Decrement">
              <Minus className="w-5 h-5" />
            </CounterButton>
            <CounterButton onClick={increment} variant="primary" ariaLabel="Increment">
              <Plus className="w-5 h-5" />
            </CounterButton>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Step size
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                value={step}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const v = parseInt(e.target.value, 10);
                  setStep(Number.isFinite(v) && v > 0 ? v : 1);
                }}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
              />
              <CounterButton onClick={reset} variant="danger" ariaLabel="Reset counter">
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </CounterButton>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Your count is stored locally in your browser.
        </p>
      </div>
    </div>
  );
}
