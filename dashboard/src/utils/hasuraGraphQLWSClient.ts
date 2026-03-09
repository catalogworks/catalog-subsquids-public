import { createClient } from "graphql-ws";

const wsClient = createClient({
	url: "wss://squidward.hasura.app/v1/graphql",
	connectionParams: async () => {
		return {
			headers: {
				"x-hasura-admin-secret": process.env
					.SQUIDWARD_HASURA_GRAPHQL_ADMIN_SECRET as string,
			},
		};
	},
});

export default wsClient;
