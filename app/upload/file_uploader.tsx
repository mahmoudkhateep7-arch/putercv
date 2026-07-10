import { SetStateAction, useRef, useState } from "react"

export default function File_uploader({ set_file_value }: { set_file_value: React.Dispatch<SetStateAction<File | null>> }) {
  const [fileName, setFileName] = useState('')

  const handle_change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = e.target
    const filesList = el.files
    if (filesList == null) { return }
    if (filesList.length == 1) {
      const file = filesList[0]
      if (!file) { return }
      set_file_value(file)
      setFileName(file.name)


    } else {
      return
    }
  }
  const upload_ref = useRef<HTMLInputElement>(null)
  const handle_remove = () => {
    set_file_value(null)
    setFileName('')
    const el = upload_ref.current
    if (el) {
      el.value = ''
    }

  }
  return (
    <div>
      <div className={`flex flex-col w-full  max-w-100 mx-auto gap-1.5 items-center`}>
        <label className={`text-2xl bg-amber-600 cursor-pointer w-fit px-6 py-3 rounded-full`} htmlFor="uploader">Upload</label>
        <input ref={upload_ref} onChange={handle_change} type="file" accept={'.pdf'}
          multiple={false} id={`uploader`}
          className={`hidden`} />
      </div>
      {fileName != '' &&
        <div className={`flex w-full   max-w-100 mx-auto gap-1.5 pt-4 justify-between text-2xl capitalize`}>
          <span>{fileName}</span>
          <span onClick={handle_remove} className={`bg-red-500 cursor-pointer p-2 px-4 text-xl`}>#</span>


        </div>
      }
    </div>

  )
}