import { AboutBranchesProps } from "./aboutBranches.types"

const AboutBranches = ({data}:AboutBranchesProps)=>{
    //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */
    return(
        <section className="flex gap-2 items-center">
            <div>{data?.icon}</div>
            <h3>{data?.country}</h3>
        </section>
    )
}
export default AboutBranches