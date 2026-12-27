import { motion } from 'framer-motion';
import type { ProcessingStage } from '@/types';

interface ProcessingStagesProps {
  stages: ProcessingStage[];
  progress: number;
}

export function ProcessingStages({
  stages,
  progress,
}: ProcessingStagesProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden"
    >
      <div className="h-2 bg-gray-100">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
          Processing Footage
        </h2>

        <div className="space-y-4">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15 }}
              className={`p-4 rounded-xl border-2 ${
                stage.completed
                  ? 'bg-green-50 border-green-200'
                  : stage.current
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-300 shadow-md'
                    : 'bg-gray-50 border-gray-100'
              }`}
            >
              <div className="flex items-center gap-4">
                {stage.completed ? (
                  <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : stage.current ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
                  >
                    <svg className="w-5 h-5 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </motion.div>
                ) : (
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-gray-400 text-lg">→</span>
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-semibold ${stage.completed ? 'text-green-700' : stage.current ? 'text-gray-900' : 'text-gray-400'}`}>
                      {stage.name}
                    </span>
                    {stage.current && (
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        Processing...
                      </motion.span>
                    )}
                  </div>
                  <p className={`text-sm ${stage.completed ? 'text-green-600' : 'text-gray-500'}`}>
                    {stage.description}
                  </p>
                </div>

                {stage.current && (
                  <motion.div initial={{ width: 0 }} animate={{ width: `${(progress - 18) * 2.5}%` }} className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-gradient-to-r from-blue-500 to-purple-600" initial={{ x: '-100%' }} animate={{ x: `-${100 - (progress - 18) * 2.5}%` }} />
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}

          {stages[stages.length - 1].completed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl text-center"
            >
              <svg className="w-16 h-16 text-green-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-bold text-green-700 mb-1">Processing Complete!</h3>
              <p className="text-green-600">Your footage has been analyzed. Check your collection.</p>
            </motion.div>
          )}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L1 21h22L12 2zm0 3.8l8.9 12.9H3.1L12 5.8z"/>
            </svg>
            <div>
              <p className="text-sm font-medium text-gray-700">Demo Mode</p>
              <p className="text-xs text-gray-500 mt-0.5">This is a demonstration using sample data. No actual AI processing is performed.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}