import { useMutation } from '@tanstack/react-query'
import { fetchVideoInfo } from '@/lib/api'
import type { VideoInfo, ApiError } from '@/types'

export function useVideoExtract() {
  return useMutation<VideoInfo, ApiError, string>({
    mutationFn: fetchVideoInfo,
  })
}
