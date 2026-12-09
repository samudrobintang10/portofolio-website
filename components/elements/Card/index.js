export default function Card({ icon, title, desc }) {
  return (
    <div className="card lift group h-full py-6 lg:py-10 px-8 lg:px-11 bg-secondary-light rounded-2xl border border-black grid gap-y-6 w-72 sm:w-full">
      <div className="mx-auto h-36 w-36 lg:h-40 lg:w-40 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
        {icon}
      </div>
      <div className="grid gap-y-4">
        <h4 className="font-nunito font-bold text-2xl text-primary-main text-center">
          {title}
        </h4>
        <p className="font-pangolin text-sm font-normal text-black text-center">
          {desc}
        </p>
      </div>
    </div>
  );
}
