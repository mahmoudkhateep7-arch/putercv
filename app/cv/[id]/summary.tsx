import { Feedback } from "@/app/data";
import SemiCircularProgress from "./half_circle";
const Helper = ({ title, score }: { title: string, score: number }) => {
  let state = 'bad'
  let bg = ''
  let score_color = ''
  const fn = () => {
    if (score > 80) {
      score_color = 'text-green-400 ';
      bg = 'bg-green-500  text-white'
      state = 'very good'
      return
    }
    if (score > 60) {
      score_color = 'text-yellow-500 ';
      state = 'good'
      bg = 'bg-yellow-500  text-black'

      return
    }
    else {
      score_color = 'text-red-500 ';
      bg = 'bg-red-500  text-white'
      state = 'bad'
      return
    }


  }
  fn()

  return (
    <div className={`flex px-4 border-b pt-3 pb-1 border-gray-100 shadow-lg justify-between  items-center`}>
      <div className={`flex capitalize gap-2 items-start`}>
        <span className={``}>{title}</span>
        <span
          className={`${bg} px-2 rounded-sm flex justify-center items-center`}>{state}</span>
      </div>
      <div className={`items-end flex `}>
        <span className={`text-2xl ${score_color} `}>{score}</span>
        <span> / 100</span>

      </div>
    </div>
  )
}
export default function Summary({ feedback }: { feedback: Feedback }) {
  return (
    <div>
      <div className={` flex pt-2 flex-col sm:flex-row justify-between gap-10`}>
        <SemiCircularProgress score={feedback.overallScore}></SemiCircularProgress>
        <div>
          <h2>Your CV Score</h2>
          <p>This result is based on the variables listed below</p>
        </div>
      </div>
      <div className={`grid grid-cols-1 gap-4 py-10`}>
        <Helper score={feedback.toneAndStyle.score} title={'tone & style'}></Helper>
        <Helper score={feedback.content.score} title={'Content'}></Helper>
        <Helper score={feedback.structure.score} title={'Structure'}></Helper>
        <Helper score={feedback.skills.score} title={'skills'}></Helper>
      </div>



    </div>
  )
}