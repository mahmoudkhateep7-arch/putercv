'use client';

import { useState, } from "react"
import Input_slash_textarea from "./input_slash_teaxarea"
import File_uploader from "./file_uploader"
import Image from "next/image"
import scan_image from '../../public/images/resume-scan.gif'
import puter from "@heyputer/puter.js"

import { convertPdfToImage } from "../components/pdf_to_img_conversion";
import { Date, Feedback, prepareInstructions } from "../data";
import { useRouter } from "next/navigation";


export default function Upload_form() {

  const navigate = useRouter()
  const [input_1, set_input_1] = useState('googlr')
  const [input_2, set_input_2] = useState('front end')
  const [teaxarea, set_teaxarea] = useState('turn figma into pretty sites')
  const [file_value, set_file_value] = useState<File | null>(null)
  const [proccessing, set_proccessing] = useState(false)
  const [status_text, set_status_text] = useState('hey')


  const handle_analses = async () => {
    const isUser = puter.auth.isSignedIn()
    if (!isUser) {
      await puter.auth.signIn()
    }

    set_proccessing(true)
    set_status_text('uploading the file....')
    if (file_value == null) { return set_status_text('failed') }
    const uploadedFile = await puter.fs.upload([file_value])
    if (!uploadedFile) { return set_status_text('failed to failed') }
    const path_exist = 'path' in uploadedFile
    if (path_exist == false) { return set_status_text('failed') }
    set_status_text(' converting to image....')
    if (file_value == null) { return }
    const img_file_obj = await convertPdfToImage(file_value)
    if (!img_file_obj.file) { return set_status_text('converting to img failed ') }
    set_status_text('uploading the image')
    const uploaded_image = await puter.fs.upload(img_file_obj.file)

    if (!uploaded_image) { return set_status_text('uploading img failed') }
    const img_path_exist = 'path' in uploaded_image
    if (img_path_exist == false) { return set_status_text('failed') }
    set_status_text('preparing data..')

    const id = crypto.randomUUID()
    const data: Date = { id, cv_path: uploadedFile.path, img_path: uploaded_image.path, input_1, input_2, teaxarea, feed_back: null }
    await puter.kv.set(`cvaa${id}`, JSON.stringify(data))
    set_status_text('extracting cv text...')


    set_status_text('turning img to base 64')

    const base64Image = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(img_file_obj.file as File);
    });
    if (!base64Image) { return }
    // how can we call tha ai ang give it the file to read  and give us response text
    set_status_text('analizing cv with ai...')
    const ai_response = await puter.ai.chat(
      prepareInstructions({ jobTitle: input_2, jobDescription: teaxarea }),
      [base64Image],
      { model: 'gpt-4o' }
    );
    if (!ai_response) { return set_status_text('ai fail') }
    let text_response = ''
    if (typeof ai_response == 'string') {
      text_response = ai_response
    } else {
      if (ai_response.message) {
        text_response = ai_response.message.content as string


      }
    }
    const response_object: Feedback = JSON.parse(text_response)
    data.feed_back = response_object
    await puter.kv.set(`cvaa${id}`, JSON.stringify(data))


    set_status_text('done ')
    set_proccessing(false)
    navigate.push(`/cv/${data.id}`)




  }


  const handle_submit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    const valid_1 = input_1.length > 1
    const valid_2 = input_2.length > 1
    const valid_3 = teaxarea.length > 1
    const valid_4 = file_value != null
    const valid = valid_1 && valid_2 && valid_3 && valid_4
    if (!valid) { return }
    handle_analses()



  }
  return (
    <div className={`pb-10`}>
      {proccessing == false &&
        <form onSubmit={handle_submit} className={`flex flex-col gap-5 px-4 pt-10`}>
          <Input_slash_textarea set_value={set_input_1} value={input_1} htmlfor_id={'company_name'} name={'Company Name'} type={1}></Input_slash_textarea>
          <Input_slash_textarea set_value={set_input_2} value={input_2} htmlfor_id={'job_title'} name={'Job Title'} type={1}></Input_slash_textarea>
          <Input_slash_textarea set_value={set_teaxarea} value={teaxarea} htmlfor_id={'Job_Description'} name={'Job Description'} type={2}></Input_slash_textarea>
          <File_uploader set_file_value={set_file_value}></File_uploader>


          <button type={'submit'} className={`text-2xl bg-amber-600 py-3 cursor-pointer rounded-full tracking-wider font-semibold`}>Analize cv</button>
        </form>
      }

      {proccessing == true &&

        <div className={`flex flex-col pt-10 items-center`}>
          <h4 className={`text-xl capitalize relative sm:top-20 top-10`}>{status_text}</h4>
          <div className={`flex justify-center `}>
            <Image alt={'scan'} className={`h-full w-auto`} src={scan_image} width={300} height={400} />
          </div>

        </div>
      }
    </div>
  )

}