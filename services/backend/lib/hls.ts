import { execFile } from 'node:child_process'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)

export async function createHls(inputPath: string, trackId: number) {
  const dir = path.join(import.meta.dirname, '../media/hls', String(trackId))
  await mkdir(dir, { recursive: true })

  await run('ffmpeg', [
    '-y', // overwrite output files
    '-loglevel', 'error', 
    '-i', inputPath,
    '-vn', // disable video, use audio only
    '-c:a', 'aac', // audio codec: aac
    '-b:a', '192k', // audio bitrate: 192kbps
    '-hls_time', '6', // segment lengths, the default is 2 seconds which is too short
    '-hls_playlist_type', 'vod', // tells ffmpeg that the file is 'complete' and is not an ongoing stream
    path.join(dir, 'index.m3u8'),
  ])
}

export async function getDuration(inputPath: string) {
  const { stdout } = await run('ffprobe', [
    '-v', 'error',
    '-format_whitelist', 'mp3,wav,flac,ogg,mov', // mov includes m4a
    '-select_streams', 'a:0',
    '-show_entries', 'stream=codec_type:format=duration',
    '-of', 'json',
    inputPath,
  ])
  const { streams, format } = JSON.parse(stdout)
  const duration = Math.round(Number(format.duration))
  if (!streams.length || !duration) throw new Error('Not a valid audio file')
  return duration
}