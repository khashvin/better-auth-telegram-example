import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { auth } from "#/lib/auth";

export const getSessionFn = createServerFn({ method: "GET" }).handler(
	async () => {
		const request = getRequest();
		const sessionData = await auth.api.getSession({
			headers: request.headers,
		});

		let user, session;

		if (!sessionData) {
			user = null;
			session = null;
		} else {
			user = sessionData.user;
			session = sessionData.session;
		}

        return {
            user,
            session,
        }
	},
);
