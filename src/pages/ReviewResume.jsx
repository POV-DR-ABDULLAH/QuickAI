import { Sparkles, FileText } from 'lucide-react'
import React, { useState } from 'react'

const ReviewResume = () => {
    const [input, setInput] = useState('')
    
      const onSubmitHandler = (e) => {
        e.preventDefault()
      }

  return (
    <div className="flex flex-wrap overflow-y-scroll p-6 items-start h-full gap-4 text-slate-700">
      {/* left cool */}
      <form onSubmit={onSubmitHandler} action="" className="w-full max-w-lg p-4 bg-white rounded-xl border border-gray-200">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-[#00DA83]" />
          <h1 className="text-xl font-semibold">Resume Review</h1>
        </div>
        <p className="mt-6 text-sm font-medium">Upload Resume</p>
        <input onClick={(e) => setInput(e.target.files[0])} accept='application/pdf' type="file" className='w-full p-2 px-3 mt-2 outline-none text-sm border border-gray-300 rounded-md' required />

        <p className="text-xs text-gray-500 font-light mt-1">Supported formats: PDF</p>
      
      <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#00DA83] to-[#009BB3] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer">
        <FileText className="w-5" />
        Review Resume
      </button>
      </form>
      {/* right cool */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 max-h-[600px]">
        <div className="flex items-center gap-3">
          <FileText className="w-6 text-[#00DA83]" />
          <h1 className="text-xl font-semibold">Analysis Result</h1>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
            <FileText className="w-9 h-9" />
            <p>Upload a resume and click "Review Resume" to get started</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewResume