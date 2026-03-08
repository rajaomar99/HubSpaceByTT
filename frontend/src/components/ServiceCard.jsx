const ServiceCard = ({ service }) => {
    const Icon = service.icon

    return (
        <div className="flex flex-col shadow-sm justify-center gap-4 p-6 w-max h-fit rounded-2xl text-[#0D1E56]
         transition-transform transform hover:-translate-y-1 hover:shadow-md active:-translate-y-1 active:shadow-md">
            <div className="bg-[#13D37E] w-fit p-3 rounded-xl">
              <Icon color="white" className="size-7" />
            </div>
            <div className="text-xl">{service.title}</div>
            <div className="w-60">{service.description}</div>
            
        </div>
    )
}

export default ServiceCard
