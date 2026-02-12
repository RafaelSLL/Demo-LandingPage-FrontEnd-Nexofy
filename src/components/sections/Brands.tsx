import Container from "../shared/Container"
import Title from "../shared/Title"

const Brands = () => {


    const logos = [
        "discord",
        "openai",
        "paypal",
        "slack",
        "spotify",
        "youtube",
    ]

    return (
        <section className="py-14 sm:py-16">
            <Container className="space-y-10">
                <div className="text-center max-w-3xl mx-auto space-y-3">
                    <Title> Trusted by Industry Leaders </Title>
                    <p className="text-heading-3 text-sm sm:text-base">
                        Join teams building faster with modern AI tooling.
                    </p>
                </div>

                <div className="flex justify-center flex-wrap gap-4 sm:gap-5">
                    {logos.map((logo, key) => (
                        <div 
                            key={key} 
                            className=" 
                            group relative
                            px-5 py-4 sm:px-6 sm:py-5
                            rounded-2xl
                            glass
                            transition
                            hover:-translate-y-0.5"
                        >
                             <span
                                className="
                                pointer-events-none absolute -inset-px rounded-2xl opacity-0
                                bg-gradient-to-r from-blue-600/25 to-violet-600/25
                                blur-lg transition
                                group-hover:opacity-100
                                "
                            />
                            <img 
                                src={`/logos/${logo}.png`} 
                                width="100" 
                                height="60" 
                                alt={logo} 
                                className="
                                 relative z-10
                                 h-7 sm:h-9 w-auto
                                 transition duration-300
                                 opacity-80 saturate-0
                                 group-hover:opacity-100 group-hover:saturate-100
                                "
                            />
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    )
}

export default Brands