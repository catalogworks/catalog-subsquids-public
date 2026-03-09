// Webhook relay route
// This API Route relays webhook events from Railway to Discord
interface DeploymentCreator {
	id: string;
	name: string;
	avatar: string;
}

interface Deployment {
	id: string;
	creator: DeploymentCreator;
	meta: object;
}

interface Project {
	id: string;
	name: string;
	description: string;
	createdAt: string;
}

interface Environment {
	id: string;
	name: string;
}

interface Service {
	id: string;
	name: string;
}
interface RailwayPayload {
	type: string;
	timestamp: string;
	project: Project;
	environment: Environment;
	deployment: Deployment;
	status: string;
	service: Service;
}

export async function GET(request: Request) {
	return new Response("Hello, Next.js!", {
		status: 200,
	});
}

export async function OPTIONS(request: Request) {
	return new Response("hello pre-flight request", {
		status: 200,
		headers: {
			"Access-Control-Allow-Origin": "*",
			"Access-Control-Allow-Methods": "POST, OPTIONS",
			"Access-Control-Allow-Headers": "Content-Type",
		},
	});
}
export async function POST(req: Request, res: Response) {
	if (req.method === "POST") {
		const request = await req.json();

		console.log("request", request);
		const { type, project, environment, deployment, service, status } =
			request as RailwayPayload;

		if (type && type !== "DEPLOY") {
			return new Response("Not a deploy event", {
				status: 200,
			});
		}

		// Discord user ID to mention
		const discordUserId = "128005496182407168"; // @computerdata
		const discordRoleId = "892148689097854997"; // @eng

		// default embed color
		let color = 3066993;

		if (status === "CRASHED") {
			// set color to red
			color = 1127128;
		}

		if (status !== "CRASHED" && status !== "SUCCESS") {
			console.log(`Not a valid event status -  received ${status}`);
			return new Response(`Not a valid event type -  received ${status}`, {
				status: 200,
			});
		}

		// Nicely formatted message
		const content = `**Deployment Event Received from Railway** :rocket:\n
    - **Event Type**: ${status}\n
    - **Service**: ${service.name} (ID: ${service.id})\n
    - **Environment**: ${environment.name} (ID: ${environment.id})\n
    - **Deployment ID**: ${deployment.id}\n
    - **Deployed by**: ${deployment.creator.name}\n
    ${
			status === "CRASHED"
				? "DEPLOYMENT HAS CRASHED! Please restart! :warning: (^●︿●^) "
				: "The deployment is completed. :white_check_mark:"
		}`;

		const discordWebhookURL =
			"https://discord.com/api/webhooks/1126205053640912977/2xaF4r5-ETdIJ2zetz96it0s23TcUW82SToA6W3TKlQdAQrmXG0qoRLmirs78eZqcpEA";

		const alert = `**alerting: <@&${discordRoleId}>**`;
		try {
			const response = await fetch(discordWebhookURL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					content: alert,
					embeds: [
						{
							title: "ALERT: Deployment Status Changed on Railway",
							description: content,
							color: color,
						},
					],
				}),
			});

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			return new Response("Message sent", {
				status: 200,
			});
		} catch (error) {
			console.error("Error sending message to Discord: ", error);
			return new Response("Error sending message to Discord", {
				status: 500,
			});
		}
	} else {
		return new Response("Method Not Allowed", {
			status: 405,
		});
	}
}
