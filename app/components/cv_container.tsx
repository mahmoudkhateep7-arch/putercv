"use client"
import { useEffect, useState } from "react";
import { Date, resumes } from "../data";
import Cv from "./cv";
import puter from "@heyputer/puter.js";
import scan_2 from '../../public/images/resume-scan-2.gif'
import Image from "next/image";
import Link from "next/link";

export default function Cv_container() {
  const [loading, set_Loading] = useState(false)
  const [cvs, set_cvs] = useState<Date[]>([])
  useEffect(() => {
    set_Loading(true)

    const is_user = puter.auth.isSignedIn()
    if (!is_user) { return set_Loading(false) }
    const get_cvs = async () => {
      const cvs = await puter.kv.list('cvaa*', true)
      console.log(cvs)
      const arr = cvs.map((obj) => {
        return JSON.parse(obj.value as string) as Date
      })
      set_cvs(arr || [])

      set_Loading(false)
    }
    get_cvs()

  }, [])

  return (
    <>
      {loading == false && <>
        {cvs.length > 0 ?

          <div className={`cv_section`}>
            <div className={`cvs_containre`}>

              {cvs.map((one_item_object) => {
                return (
                  <Cv key={one_item_object.id} one_item_object={one_item_object}></Cv>
                )
              })}

            </div>
          </div> :
          <>
            <div className={`h-200 flex justify-center items-center`}>
              <div className={` flex flex-col bg-white border p-4  rounded-2xl shadow-lg items-center gap-5`}>
                <h3 className={`text-black `}>You have no CVs upload one </h3>
                <Link href={'/upload'} className={`px-10 py-3 bg-blue-500 rounded-full text-xl font-semibold`}>Upload</Link>
              </div>
            </div>

          </>
        }
      </>
      }
      {loading &&

        <Image alt={'loading'} src={scan_2} width={400} height={400} />
      }

    </>
  )
}