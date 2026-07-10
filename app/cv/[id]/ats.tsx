import { Feedback } from "@/app/data";
import Image from "next/image";
import good_img from '../../../public/icons/ats-good.svg'
import bad_img from '../../../public/icons/ats-bad.svg'

export default function Ats({ feedback }: { feedback: Feedback }) {
  let state = 'bad'
  const score = feedback.ATS.score
  const fn = () => {
    if (score > 80) {
      state = 'excellent'
      return
    }
    if (score > 60) {
      state = 'good job'

      return
    }
    else {
      state = 'bad joj'

    }
  }
  fn()
  return (
    <div className={`ats p-4 rounded-3xl`}>
      <h3 className={`text-2xl font-semibold`}>ATS Score - ${score}/100</h3>
      <span className={`capitalize font-semibold pb-1`}>{state}</span>
      <p>this score represents how well your cv is likely to perform in ATSs used by Employers </p>
      <div className={`flex flex-col gap-1 pt-4`}>
        {feedback.ATS.tips.map(({ tip, type }, idx) => {
          return (
            <div key={idx} className={`flex gap-2 items-center font-semibold ${type == 'improve' ? 'text-yellow-800' : 'text-green-800'}`}>
              {type == 'good' ?
                <div>
                  <Image alt={'good'} src={good_img} height={20} width={20} />
                </div> :

                <div>
                  <Image alt={'good'} src={bad_img} height={20} width={20} />
                </div>
              }
              <span >{tip}</span>

            </div>
          )
        })}
      </div>
    </div>
  )
}