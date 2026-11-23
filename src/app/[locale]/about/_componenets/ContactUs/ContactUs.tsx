import { ContactUsProps } from "./contactUs.types"

const ContactUs=({data}:ContactUsProps)=>{
    return(
        <section className="flex gap-2">
            <div>{data?.icon}</div>
            <div className="text-base md:text-lg 2xl:text-xl">{data?.info}</div>
        </section>
    )
}
export default ContactUs