import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dots = Array.from({ length: 96 }, (_, index) => index);

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: "#ffffff",
                    color: "#0a0a0a",
                    padding: "72px 80px",
                    position: "relative",
                }}>
                <div
                    style={{
                        position: "absolute",
                        right: 0,
                        top: 0,
                        width: 520,
                        height: 520,
                        display: "flex",
                        flexWrap: "wrap",
                        alignContent: "flex-start",
                        gap: 12,
                        padding: 52,
                        opacity: 0.22,
                    }}>
                    {dots.map((dot) => (
                        <div
                            key={dot}
                            style={{
                                width: 4,
                                height: 4,
                                borderRadius: 9999,
                                background: "#0a0a0a",
                            }}
                        />
                    ))}
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontFamily: "monospace",
                        fontSize: 20,
                        letterSpacing: 4,
                        textTransform: "uppercase",
                        color: "#737373",
                    }}>
                    <span>{site.name}</span>
                    <span>portfolio · 2026</span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div
                        style={{
                            fontSize: 96,
                            fontWeight: 700,
                            letterSpacing: -4,
                            lineHeight: 1,
                        }}>
                        {site.name}
                    </div>
                    <div
                        style={{
                            fontSize: 38,
                            fontWeight: 400,
                            color: "#525252",
                            lineHeight: 1.2,
                        }}>
                        {site.role}
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px solid #e5e5e5",
                        paddingTop: 28,
                        fontFamily: "monospace",
                        fontSize: 20,
                        color: "#525252",
                    }}>
                    <span>{site.url.replace(/^https?:\/\//, "")}</span>
                    <span>web · mobile · tools</span>
                </div>
            </div>
        ),
        { ...size },
    );
}
