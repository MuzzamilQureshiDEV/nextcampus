import { Counter } from "../components/ui/Counter";
import { stats } from "../data/stats";

export function Stats() {
  return (
    <section aria-label="NextCampus in numbers" className="border-b border-navy/5 bg-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8 lg:py-14">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse items-center text-center lg:border-l lg:border-navy/10 lg:first:border-l-0">
            <dt className="mt-1 text-sm font-medium text-ink">{s.label}</dt>
            <dd className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              <Counter to={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
