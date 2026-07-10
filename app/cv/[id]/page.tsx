import { Metadata } from "next";
import Cv_review_c from "./cv_review_C";

export const metadate: Metadata = {
  title: 'review cv'
}

export default function Cv_Review() {
  return (
    <div>
      <Cv_review_c></Cv_review_c>
    </div>
  )
}