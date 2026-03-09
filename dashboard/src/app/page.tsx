import Dashboard from "@/components/Dashboard/Dashboard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Home() {
	return (
		<>
			<Navbar />
			<div className="pt-16 pb-4">
				<Dashboard />
			</div>
			<p className="px-5 mt-4 text-sm font-mono pb-16 text-secondary">
				Welcome to the Squidward Dashboard
				<br />
				<br />
				Squidward is Catalog&apos;s indexer — it&apos;s what we use to read data
				from the Ethereum blockchain
				<br />
				If the status is OK!, then everything should be working as expected
				<br />
				Occasionally Squidward hiccups, making Catalog appear slightly out of
				date
				<br />
				It&apos;s usually back up to speed in a few minutes :)
			</p>
			<Footer />
		</>
	);
}
