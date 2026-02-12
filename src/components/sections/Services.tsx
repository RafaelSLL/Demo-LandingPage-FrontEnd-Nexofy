import { services } from "../../utils/services-data"
import Service from "../cards/Service"
import Container from "../shared/Container"
import Paragraph from "../shared/Paragraph"
import Title from "../shared/Title"

const Services = () => {
  return (
    <section id="services" className="py-16 sm:py-20 relative">
        <Container className="space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
                <Title> Our AI Services</Title>
                <Paragraph>
                    Unlock the potencial of adbanced machine learning, natural language
                    processing, and predictive analytics. Our services include:
                </Paragraph>
            </div>

             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, key) => (
            <div
              key={key}
              className="
                group relative rounded-2xl glass p-6 sm:p-7
                transition hover:-translate-y-1
              "
            >
              {/* glow */}
              <span
                className="
                  pointer-events-none absolute -inset-px rounded-2xl opacity-0
                  bg-gradient-to-r from-blue-600/20 to-violet-600/20
                  blur-lg transition group-hover:opacity-100
                "
              />

              <div className="relative z-10 space-y-4">
                {/* Icon badge */}
                <div
                  className="
                    w-11 h-11 rounded-xl flex items-center justify-center
                    bg-gradient-to-r from-blue-600/15 to-violet-600/15
                    border border-box-border
                    text-heading-1
                  "
                >
                  {service.icon}
                </div>

                <h3 className="text-heading-1 font-semibold text-lg">
                  {service.title}
                </h3>

                <p className="text-heading-3 text-sm leading-relaxed">
                  {service.description}
                </p>

                <a
                  href="#"
                  className="
                    inline-flex items-center gap-2 text-sm font-medium
                    text-heading-2 opacity-80 group-hover:opacity-100 transition
                  "
                >
                  Learn more
                  <span className="transition group-hover:translate-x-0.5">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
        </Container>
    </section>
  )
}

export default Services