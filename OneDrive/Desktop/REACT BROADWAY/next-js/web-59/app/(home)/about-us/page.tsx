// const AboutUs = () => {
//     return(
//         <>
//         This is about us Page
//         </>
//     )
// }

import Header from "@/header/Header";
import { Metadata } from "next";
import { metadata } from "../layout";

// export default AboutUs

// export const metadata:Metadata ={
//   title: "About Us || Corporate page"
// }

export const generateMetadata = async (): Promise<Metadata> => {
  //TODO: Fetch dynamic data
  return {
    title: "About us Page || Corporate Page",
  } as Metadata;
};

const AboutUs = () => {
  return <>This is about us page</>;
};

export default AboutUs;
