"use client";
import puter from "@heyputer/puter.js";
import Link from "next/link";

export default function Nav() {
  const logoutf = async () => {
    puter.auth.signOut()
    window.location.reload()

  }

  return (
    <div className={` nav_bar`}>
      <div className={`nav_flex`}>
        <Link className={`nav_logo_btn`} href={'/'}>RESUMIND</Link>
        <div className={`cursor-pointer bg-red-400 p-2 text-white`} onClick={logoutf}>Log out</div>
        <Link className={`nav_upload_btn`} href={'/upload'}>Upload Resume</Link>

      </div>
    </div>
  )
}


