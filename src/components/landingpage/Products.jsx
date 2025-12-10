'use client';
import React from 'react';
import { ZoomParallax } from '../ui/zoom-parallax.jsx';
import { Code2, Brain, HeartPulse, Link2, Cloud, BarChart3 } from 'lucide-react';

export default function Product() {
	const services = [
		{
			title: 'Custom SaaS Development',
			description: '',
			icon: Code2,
			backgroundColor: 'bg-gradient-to-br from-blue-500 to-indigo-600',
			buttonText: 'Learn More',
			rotatingWords: ["Development", "Testing", "Deployment"],
		},
		{
			title: 'AI & Automation',
			description: 'LLM workflows, claim automation, document extraction, chatbots.',
			icon: Brain,
			backgroundColor: 'bg-gradient-to-br from-violet-400 to-purple-500',
			buttonText: 'Explore AI',
		},
		{
			title: 'Healthcare Software',
			description: 'HIPAA-ready systems built for clinics, hospitals, and digital health.',
			icon: HeartPulse,
			backgroundColor: 'bg-gradient-to-br from-emerald-400 to-teal-500',
			buttonText: 'Get Started',
			featured: true,
		},
		{
			title: 'Integration Services',
			description: 'EHR, insurance, payments, appointment systems.',
			icon: Link2,
			backgroundColor: 'bg-gradient-to-br from-amber-400 to-orange-500',
			buttonText: 'View Services',
		},
		{
			title: 'Cloud Infrastructure',
			description: 'Scalable, secure cloud solutions with automated deployment.',
			icon: Cloud,
			backgroundColor: 'bg-gradient-to-br from-cyan-400 to-sky-500',
			buttonText: 'Deploy Now',
		},
		{
			title: 'Data Analytics',
			description: 'Real-time insights and reporting for healthcare operations.',
			icon: BarChart3,
			backgroundColor: 'bg-gradient-to-br from-pink-400 to-rose-500',
			buttonText: 'Analyze Data',
		},
	];

	return (
		<section className="w-full">
			<div className="relative flex h-[50vh] items-center justify-center bg-white">
				{/* Radial spotlight */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute -top-1/2 left-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.1),transparent_50%)] blur-[30px]"
				/>
                {/* shift down title */}
				<h1 className="text-center text-4xl md:text-7xl font-bold text-gray-900">
					Explore Our Services
				</h1>
			</div>
			<ZoomParallax services={services} />
			<div className="h-[50vh] bg-white"/>
		</section>
	);
}