
import Link from "next/link";

export default function Nav() {

  return (
    <div className={` nav_bar`}>
      <div className={`nav_flex`}>
        <Link className={`nav_logo_btn`} href={'/'}>RESUMIND</Link>

        <Link className={`nav_upload_btn`} href={'/upload'}>Upload Resume</Link>

      </div>
    </div>
  )
}


