"use client";
import scan_2 from '../../../public/images/resume-scan-2.gif'
import { Date, Feedback } from "@/app/data";
import puter from "@heyputer/puter.js";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Summary from './summary';
import Ats from './ats';
import Details from './details';

export default function Cv_review_c() {
  const { id } = useParams()
  const [s_img_url, set_img_url] = useState('')
  const [s_pdf_url, set_pdf_url] = useState('')
  const [s_feedback, set_feedback] = useState<Feedback | null>(null)
  useEffect(() => {


    if (!id) return;

    const getCv = async () => {
      const isUser = puter.auth.isSignedIn()
      if (!isUser) {
        await puter.auth.signIn()
      }

      const cv = await puter.kv.get(`cvaa${id}`)
      if (!cv) { return }
      if (!(typeof cv == 'string')) { return }
      const obj: Date = JSON.parse(cv)

      console.log(typeof obj.feed_back)
      const { cv_path, feed_back, img_path, input_1, input_2, teaxarea } = obj
      set_feedback(feed_back)
      const img_blob = await puter.fs.read(img_path)
      const pdf_blob = await puter.fs.read(cv_path)

      if (!pdf_blob || !img_blob) { return }

      const pdf_blob_fixed = new Blob([pdf_blob], { type: 'application/pdf' })

      const img_url = URL.createObjectURL(img_blob)
      const pdf_url = URL.createObjectURL(pdf_blob_fixed)



      await new Promise((res) => {
        setTimeout(() => {
          res(3)
        }, 1000);
      })

      set_img_url(img_url)
      set_pdf_url(pdf_url)
      console.log(pdf_url)








    }

    getCv()

  }, [id])
  return (
    <div>

      <div className={`flex flex-col-reverse items-start lg:flex-row pb-10`}>


        <a href={s_pdf_url} target={'_blank'} className={`p-2 w-full  sm:px-4 items-center justify-center  flex-1 flex `}>
          {s_img_url != '' &&

            <Image className={`lg:w-full rounded-2xl h-100  border lg:h-auto border-black`} alt={'cv '} src={s_img_url} width={400} height={400} />
          }
          {s_img_url == '' &&
            <Image className={`w-100 rounded-2xl  p-3 border h-auto border-black`} alt={'scan '} src={scan_2} width={400} height={400} />
          }
        </a>

        <div className={`p-2 lg:flex-1 sm:px-4 lg:px-10`}>
          <h2 className={`text-2xl font-semibold`}>CV Review</h2>
          {s_feedback &&

            <div>
              <Summary feedback={s_feedback}></Summary>
              <Ats feedback={s_feedback}></Ats>
              <Details feedback={s_feedback}></Details>

            </div>
          }
        </div>


      </div>





    </div>
  )
}