import Button from "../shared/Button"
import Container from "../shared/Container"
import Paragraph from "../shared/Paragraph"
import Numbers from "./Numbers"

const Hero = () => {
  return (
    <section className="relative pt-32 lg:pt-36"> 
      <Container className="flex flex-col lg:flex-row gap-10 lg:gap-12">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <span 
            className="absolute left-[-120px] top-[120px] h-[380px] w-[380px] rounded-full
               bg-blue-600 blur-blob">
        </span>
        <span className="absolute right-[-160px] top-[80px] h-[420px] w-[420px] rounded-full
               bg-violet-600 blur-blob">
        </span>
        <span className="absolute right-[10%] bottom-[-180px] h-[420px] w-[420px] rounded-full
               bg-fuchsia-500 blur-blob opacity-20">
        </span>
        </div>

        <div className="relative flex flex-col items-center text-center 
                        lg:text-left lg:py-8 lg:items-start lg:max-w-none 
                        max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2">
          <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05]"> 
            Empower Your Business 
            <span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 ml-2">
                with AI 
            </span>
          </h1>
          <Paragraph className="mt-8">
            Our AI SaaS plataform seamlessly integrates with your existing
            workflows to deliver real-time insights, intelligent automation, and
            data-driven decision-making. Experience a future where tour business
            runs smarter, faster, and more efficiently.
          </Paragraph>
          <div className="mt-10 w-full flex max-w-md mx-auto lg:mx-0">
            <div className="flex sm:flex-row flex-col gap-5 w-full">
              <form
                action="#"
                className="py-1 pl-6 w-full pr-1 flex gap-3 items-center text-heading-3
                           glass rounded-full transition
                           focus-within:border-primary/70 focus-within:bg-body"
              >
                <span className="min-w-max pr-3 border-r border-box-border/60">
                   <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 7.5A2.25 2.25 0 0 1 5.25 5.25h13.5A2.25 2.25 0 0 1 21 7.5v9A2.25 2.25 0 0 1 18.75 18.75H5.25A2.25 2.25 0 0 1 3 16.5v-9Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 7.5 12 13.5 21 7.5"
                      />
                    </svg>
                </span>
                <input 
                  type="email" 
                  placeholder="josh@email.com" 
                  className="w-full py-3 outline-none bg-transparent"
                />
                <Button className="min-w-max text-white">
                <span className="relative z-[5]">Get Started</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
        <div className="flex flex-1 lg:w-1/2 relative lg:mx-0 mx-auto max-w-3xl">
          <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-r from-blue-600/30 
                          to-violet-600/30 blur-2xl"/>

          <div className="relative overflow-hidden rounded-3xl border border-box-border glass">
          <img
            src="https://images.pexels.com/photos/7773731/pexels-photo-7773731.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt="Hero image"
            className="h-full w-full object-cover max-h-96 lg:max-h-none"
          />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr 
                          from-black/40 via-transparent to-black/20 dark:from-black/55 
                          dark:to-black/25" />
        </div>
        
      </Container>
      <Numbers/>
    </section>
  )
}

export default Hero