import { Feedback } from "@/app/data";
import { SetStateAction, useState } from "react";
import waring_sgv from '../../../public/icons/warning.svg'
import check_sgv from '../../../public/icons/check.svg'
import Image from "next/image";

const Helper = ({ title, obj, id, set_active_id, active_id }: {
  active_id: number
  id: number,
  set_active_id: React.Dispatch<SetStateAction<number>>
  title: string, obj: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string;
      explanation: string;
    }[];
  }
}) => {
  const handle_click = () => {
    if (id == active_id) { set_active_id(-2); return }
    set_active_id(id)
  }
  return (
    <div>
      <div onClick={handle_click} className={`flex border-b pb-1 border-gray-300 shadow-lg justify-between items-start`}>
        <div className={`flex gap-5 items-start`}>
          <span className={`sm:text-2xl  capitalize tracking-wide font-semibold`}>{title} </span>
          <div className={`flex items-end`}>
            <span className={`sm:text-3xl font-semibold`}>{obj.score}</span>
            <span>/ 100</span>
          </div>
        </div>
        <div >⬇</div>
      </div>
      {id == active_id &&

        <div>
          <div className={`grid sm:grid-cols-2 grid-cols-1 pb-5 pt-5 gap-2`}>
            {obj.tips.map(({ explanation, tip, type }, idx) => {

              const img_url = type == 'good' ? check_sgv : waring_sgv
              return (
                <div className={`flex items-center gap-2`} key={idx}>
                  <Image alt={'icon'} src={img_url} width={20} height={20} />
                  <span>{tip}</span>
                </div>
              )
            })}
          </div>

          <div className={`flex flex-col gap-2`}>
            {obj.tips.map(({ explanation, tip, type }, idx) => {
              const styles = type == 'good' ? 'bg-green-400' : 'bg-yellow-500'
              return (
                <div className={`flex ${styles} flex-col p-1 gap-1`} key={idx}>
                  <h3 className={`font-semibold`}>{tip}</h3>
                  <p>{explanation}</p>
                </div>
              )
            })}
          </div>
        </div>
      }


    </div>
  )
}
export default function Details({ feedback }: { feedback: Feedback }) {
  const [active_id, set_active_id] = useState(-1)
  return (
    <div className={` my-5 sm:p-4 p-2 border  flex flex-col gap-5 `}>
      <Helper active_id={active_id} set_active_id={set_active_id} id={1} obj={feedback.content} title={'Score'}></Helper>
      <Helper active_id={active_id} set_active_id={set_active_id} id={2} obj={feedback.skills} title={'skills'}></Helper>
      <Helper active_id={active_id} set_active_id={set_active_id} id={3} obj={feedback.structure} title={'structure'}></Helper>
      <Helper active_id={active_id} set_active_id={set_active_id} id={4} obj={feedback.toneAndStyle} title={'tone And Style'}></Helper>


    </div>
  )
}