import { useEffect } from "react";

export default function SocialFeed() {
    useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://apps.elfsight.com/p/platform.js";
        script.async = true;
        document.body.appendChild(script);
    }, []);

    return (
        <section className="px-6 py-16 text-center">
            <h2 className="text-2xl font-bold mb-6">
                Latest Updates
            </h2>

            {/* Replace with your widget ID */}
            <div className="elfsight-app-XXXXXXXX"></div>
        </section>
    );
}