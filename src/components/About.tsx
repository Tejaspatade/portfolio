import { motion } from "framer-motion";
import { HiCode, HiLightningBolt, HiCube } from "react-icons/hi";
import type { IconType } from "react-icons";

interface Highlight {
	icon: IconType;
	title: string;
	description: string;
	bar: string;
	iconBg: string;
	iconColor: string;
}

const highlights: Highlight[] = [
	{
		icon: HiCode,
		title: "Cross-Stack Engineering",
		description:
			"Building across frontend, backend, desktop, and AI systems with the ability to rapidly adapt to new technologies and complex architectures.",
		bar: "bg-indigo-400",
		iconBg: "bg-indigo-100 dark:bg-indigo-900/30",
		iconColor: "text-indigo-500",
	},
	{
		icon: HiLightningBolt,
		title: "AI-Driven Development",
		description:
			"Leveraging modern AI workflows, GenAI integrations, and intelligent tooling to build faster, smarter, and higher-quality software.",
		bar: "bg-violet-400",
		iconBg: "bg-violet-100 dark:bg-violet-900/30",
		iconColor: "text-violet-500",
	},
	{
		icon: HiCube,
		title: "Enterprise Product Mindset",
		description:
			"Focused on scalable architecture, clean user experiences, collaboration, and delivering polished production-ready solutions.",
		bar: "bg-teal-400",
		iconBg: "bg-teal-100 dark:bg-teal-900/30",
		iconColor: "text-teal-500",
	},
];

export default function About() {
	return (
		<section
			id="about"
			className="min-h-screen flex items-center py-12 relative bg-neutral-50 dark:bg-neutral-950"
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
				<div className="grid md:grid-cols-5 gap-10 md:gap-14">
					{/* ── Left Column: Text ── */}
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, margin: "-100px" }}
						transition={{ duration: 0.6 }}
						className="md:col-span-2 flex flex-col justify-center"
					>
						<span className="inline-block self-start px-4 py-1.5 mb-4 text-sm font-medium text-primary-700 dark:text-primary-300 bg-primary-100 dark:bg-primary-900/50 rounded-full">
							About Me
						</span>
						<h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
							Who I Am
						</h2>
						<p className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
							I'm a Software Engineer with experience building
							production-scale enterprise, fintech, and
							AI-integrated applications across multiple
							technology stacks. Over the past 1.8+ years, I've
							worked across frontend, backend, desktop, and
							AI-focused systems using technologies like Angular,
							React, Python, Java, .NET, FastAPI, and C++.
						</p>
						<p className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-400 mt-4">
							What excites me most about engineering is the
							ability to rapidly adapt, solve complex problems,
							and build systems that create real impact. Recently,
							my focus has increasingly shifted toward AI-driven
							development, GenAI integrations, and modern
							engineering workflows that improve both product
							quality and development efficiency.
						</p>
					</motion.div>

					{/* ── Right Column: Cards ── */}
					<div className="md:col-span-3 flex flex-col gap-4 md:gap-5 justify-center">
						{highlights.map((item, index) => (
							<motion.div
								key={item.title}
								initial={{ opacity: 0, x: 30 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true, margin: "-80px" }}
								transition={{
									duration: 0.5,
									delay: index * 0.15,
								}}
								className="group relative flex items-start gap-5 bg-white dark:bg-neutral-900 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300"
							>
								{/* Accent bar */}
								<div
									className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full ${item.bar} opacity-70 group-hover:opacity-100 transition-opacity`}
								/>

								<div
									className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${item.iconBg} group-hover:scale-110 transition-transform duration-300`}
								>
									<item.icon
										className={`w-5 h-5 ${item.iconColor}`}
									/>
								</div>

								<div className="flex-1 min-w-0">
									<h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
										{item.title}
									</h3>
									<p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
										{item.description}
									</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
