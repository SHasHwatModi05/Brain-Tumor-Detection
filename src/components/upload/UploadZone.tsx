import { useRef, useEffect } from 'react'
import { UploadCloud, Image as ImageIcon, X, AlertCircle, CheckCircle2, Info } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useImageUpload } from '@/hooks/useImageUpload'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { formatFileSize } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface UploadZoneProps {
  onFileReady: (file: File, previewUrl: string) => void
  onReset?: () => void
  className?: string
}

export function UploadZone({ onFileReady, onReset, className }: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const {
    uploadedFile,
    isDragOver,
    error,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileInput,
    reset,
  } = useImageUpload()

  const handleReset = () => {
    reset()
    onReset?.()
  }

  // Notify parent when a file is ready
  useEffect(() => {
    if (uploadedFile) {
      onFileReady(uploadedFile.file, uploadedFile.previewUrl)
    }
  }, [uploadedFile, onFileReady])

  return (
    <div className={cn('w-full', className)}>
      <AnimatePresence mode="wait">
        {!uploadedFile ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={(e) => {
                handleDrop(e)
              }}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                'relative border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-200',
                isDragOver
                  ? 'border-teal-500 bg-teal-50 scale-[1.01]'
                  : 'border-slate-300 bg-white hover:border-teal-400 hover:bg-slate-50',
              )}
              role="button"
              tabIndex={0}
              aria-label="Upload MRI image"
              onKeyDown={e => e.key === 'Enter' && fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                onChange={(e) => {
                  handleFileInput(e)
                  const file = e.target.files?.[0]
                  if (file) {
                    const url = URL.createObjectURL(file)
                    onFileReady(file, url)
                  }
                }}
                className="hidden"
                id="mri-file-input"
                aria-label="Select MRI image file"
              />
              <div className={cn(
                'w-16 h-16 rounded-2xl flex items-center justify-center transition-colors duration-200',
                isDragOver ? 'bg-teal-100' : 'bg-slate-100',
              )}>
                <UploadCloud className={cn('w-8 h-8', isDragOver ? 'text-teal-600' : 'text-slate-400')} />
              </div>
              <div className="text-center">
                <p className="text-slate-700 font-semibold">
                  {isDragOver ? 'Drop to upload' : 'Drag & drop your MRI image'}
                </p>
                <p className="text-slate-400 text-sm mt-1">or click to browse</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="default">JPEG</Badge>
                <Badge variant="default">JPG</Badge>
                <Badge variant="default">PNG</Badge>
                <span className="text-slate-300 text-xs">• Max 10 MB</span>
              </div>
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 flex items-start gap-2 text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tip */}
            <div className="mt-3 flex items-start gap-2 text-slate-400 bg-slate-50 rounded-xl px-4 py-3">
              <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-xs leading-relaxed">
                For best results, upload a T1-weighted or T2-weighted axial brain MRI scan. Coronal and sagittal views are also accepted. All processing happens locally — no image data is sent to any server in this prototype.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden card-shadow"
          >
            {/* Preview image */}
            <div className="relative bg-slate-900 flex items-center justify-center" style={{ minHeight: 280 }}>
              <img
                src={uploadedFile.previewUrl}
                alt="Uploaded MRI scan"
                className="max-h-72 max-w-full object-contain"
              />
              <button
                onClick={handleReset}
                className="absolute top-3 right-3 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                aria-label="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-3">
                <Badge variant="success">
                  <CheckCircle2 className="w-3 h-3" />
                  Image loaded
                </Badge>
              </div>
            </div>

            {/* File info */}
            <div className="px-5 py-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ImageIcon className="w-4 h-4 text-slate-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{uploadedFile.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {formatFileSize(uploadedFile.size)}
                    {uploadedFile.width && uploadedFile.height &&
                      ` · ${uploadedFile.width} × ${uploadedFile.height} px`}
                    {` · ${uploadedFile.type}`}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                  leftIcon={<X className="w-3.5 h-3.5" />}
                  className="ml-auto flex-shrink-0"
                >
                  Remove
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
