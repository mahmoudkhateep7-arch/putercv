"use client"

import Link from "next/link"
import { Date, Feedback, Resume } from "../data"
import CircularProgress from "./score_circle"
import Image from "next/image"
import { useEffect, useState } from "react"
import puter from "@heyputer/puter.js"
import scan from '../../public/images/resume-scan-2.gif'

export default function Cv({ one_item_object }: { one_item_object: Date }) {
  const { cv_path, feed_back, id, img_path, input_1, input_2, teaxarea } = one_item_object
  console.log(img_path)
  const [my_url, set_url] = useState('')

  useEffect(() => {
    if (!img_path) { return }
    const get_url = async () => {
      const readableurl = await puter.fs.getReadURL(img_path)
      console.log(readableurl)
      set_url(readableurl)
    }
    get_url()

  }, [])
  if (!feed_back) { return }

  return (
    <Link href={`/cv/${id}`} className={` cv_link`}>
      <div className={`cv_container`}>
        <div className={`cv_text_circle_container`}>
          <div className={`cv_text_container`}>
            <h3 className={`cv_company_name`}>{input_1}</h3>
            <h4>{input_2}</h4>
          </div>
          <div className={`cv_svg_container`}>

            <CircularProgress score={feed_back.overallScore}></CircularProgress>
          </div>
        </div>
        <div className={`cv_image_container`}>
          {my_url.length > 0 ?
            <Image className={`cv_image`} alt={'cv'} src={my_url} width={400} height={400} />
            :
            <Image className={`cv_image`} alt={'cv'} src={scan} width={400} height={400} />


          }
        </div>
      </div>



    </Link>
  )
}