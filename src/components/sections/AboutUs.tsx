import { Info } from "../cards/Info"
import Container from "../shared/Container"
import Paragraph from "../shared/Paragraph"
import Title from "../shared/Title"

const AboutUs = () => {
  return (
    <section id="about-us" className="py-16 sm:py-20">
      <Container className="flex flex-col md:flex-row gap-10 lg:gap-14 items-center">
        {/* IMAGE */}
        <div className="w-full md:w-5/12 lg:w-1/2">
          <div className="relative">
            {/* glow */}
            <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-r from-blue-600/25 to-violet-600/25 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl glass">
              <img
                src="https://images.pexels.com/photos/8728381/pexels-photo-8728381.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                className="w-full h-80 sm:h-96 object-cover"
                alt="About Our Mission"
              />
              {/* overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-black/15 dark:from-black/55 dark:to-black/25" />
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="w-full md:w-7/12 lg:w-1/2 flex flex-col space-y-5">
          <Title>About Our AI Solution</Title>

          <Paragraph>
            We’re on a mission to empower businesses with transformative AI.
            Our team combines cutting-edge research with practical engineering
            to deliver solutions that adapt to your workflow.
          </Paragraph>

          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-r from-blue-600/15 to-violet-600/15 border border-box-border">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                    stroke="currentColor"
                    className="text-heading-1"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                    />
                  </svg>
                </div>
                <h4 className="text-heading-1 font-semibold">Mission</h4>
              </div>
              <p className="text-heading-3 text-sm mt-3 leading-relaxed">
                Use AI to solve real problems and improve people’s lives.
              </p>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-r from-blue-600/15 to-violet-600/15 border border-box-border">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                    stroke="currentColor"
                    className="text-heading-1"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                    />
                  </svg>
                </div>
                <h4 className="text-heading-1 font-semibold">Vision</h4>
              </div>
              <p className="text-heading-3 text-sm mt-3 leading-relaxed">
                Drive innovation and growth with reliable AI systems.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default AboutUs