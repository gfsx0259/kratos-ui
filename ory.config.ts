import type { OryClientConfiguration } from "@ory/elements-react"

const config: OryClientConfiguration = {
    sdk: {url: process.env.NEXT_PUBLIC_ORY_SDK_URL },
    project: {
        name: "o10r auth",
        default_locale: "en",
        default_redirect_url: "/",
        locale_behavior: "force_default",
        registration_enabled: true,
        verification_enabled: true,
        recovery_enabled: true,
        login_ui_url: "/auth/login",
        registration_ui_url: "/auth/registration",
        verification_ui_url: "/auth/verification",
        recovery_ui_url: "/auth/recovery",
        settings_ui_url: "/auth/settings",
        error_ui_url: "/auth/error",
    },
}
export default config
