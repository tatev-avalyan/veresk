import { IFile, INewsInfoFull } from "@/@types/api/news";
import newsApi from '@/api/news'
import { downloadBlob } from "@/utils/download";

export function useNews() {
  // FETCH DATA ----------------------------------------------------------------

  const fetchNewsById = (id: number): Promise<INewsInfoFull> => {
    return newsApi.content(id)
      .then((response) => {
        console.log('response:', response);
        
        return response
      })
  }

  const fetchFile = (id: number): Promise<Blob> => {
    return newsApi.file(id)
      .then((response) => {
        console.log('response:', response);
        return response
      })
  }

  // GET DATA

  const downloadFile = (file: IFile) => {
    fetchFile(file.ID).then((blob) => {
      console.log('blob:', blob);
      
      downloadBlob(blob, file.Name)
    })
  }

  return {
    fetchNewsById,
    downloadFile
  }
}