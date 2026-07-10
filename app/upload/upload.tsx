import { Metadata } from "next";
import Nav from "../components/nav";
import Upload_text_gif from "./upload_text_git";
import Upload_form from "./upload_form";

export const metadata: Metadata = {
  title: 'upload',

}
export default function Upload() {
  return (
    <div className={`bg-gradient   min-h-screen  text-white  relative`}>

      <Nav></Nav>
      <Upload_text_gif></Upload_text_gif>
      <Upload_form></Upload_form>



    </div>
  )
}