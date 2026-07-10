import { Metadata } from "next";
import Upload from "./upload";

export const metadata: Metadata = {
  title: 'upload',
  icons: {
    icon: '/favicon.ico'

  }
}
export default function upload_page() {


  return (
    <div className={`bg-gradient   min-h-screen  text-white  relative`}>

      <Upload></Upload>

    </div>
  )
}