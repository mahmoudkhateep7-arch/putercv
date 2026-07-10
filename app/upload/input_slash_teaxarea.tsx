import { SetStateAction } from "react";

export default function Input_slash_textarea(
  { type, htmlfor_id, name, value, set_value }:
    { type: number, htmlfor_id: string, name: string, value: string, set_value: React.Dispatch<SetStateAction<string>> }) {
  const handel_change = (e: React.ChangeEvent<HTMLInputElement>) => {
    set_value(e.target.value)
  }
  const textarea_change = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    set_value(e.target.value)

  }

  return (
    <div className={`flex w-full flex-col  max-w-100 mx-auto gap-1.5 `}>
      <label className={`text-xl font-semibold w-fit cursor-pointer `} htmlFor={htmlfor_id}>{name}</label>
      {type == 1 &&
        <input value={value} onChange={handel_change} className={`outline-0 px-6 py-3 bg-white text-black rounded-xl text-xl border`} placeholder={name} type="text" id={htmlfor_id} />

      }
      {type == 2 &&
        <textarea value={value} onChange={textarea_change} className={`outline-0 px-6 py-3 bg-white text-black rounded-xl overflow-hidden resize-none  text-xl border`}
          placeholder={name} id={htmlfor_id} ></textarea>

      }
    </div>
  )
}