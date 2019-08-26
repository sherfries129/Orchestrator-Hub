/**
 * Design tokens for Agent FM Desktop.
 * Single source of truth for all colors, spacing, typography, radii, elevation, and transitions.
 *
 * Palette: cooler neutral darks + restrained blue accent.
 * Typography: macOS system sans + JetBrains Mono.
 */

export const colors = {
	// Backgrounds
	bg: "#181818",
	bgSurface: "#232323",
	bgElevated: "#272727",
	bgSidebar: "#1F1F1F",
	bgCard: "#232323",
	bgCardHover: "#292929",
	bgCardInset: "rgba(255,255,255,.018)",
	bgOverlay: "rgba(0,0,0,.65)",
	bgHeader: "rgba(255,255,255,.03)",
	bgSidebarHover: "rgba(255,255,255,.03)",
	bgSidebarSelected: "rgba(255,255,255,.055)",
	bgSettingsPanel: "rgba(255,255,255,.022)",
	bgSettingsPanelRaised: "rgba(255,255,255,.03)",
	bgStationBar: "rgba(0,0,0,.15)",
	bgInput: "rgba(255,255,255,.035)",
	bgSegmentActive: "rgba(76,130,255,.12)",

	// Accent — blue
	accent: "#4C82FF",
	accentLight: "#8FADFF",
	accentDim: "rgba(76,130,255,.12)",
	accentGlow: "rgba(76,130,255,.22)",
	accentMuted: "rgba(76,130,255,.08)",

	// Blocker/Attention — warm orange
	blocker: "#F97316",
	blockerText: "#FDBA74",
	blockerDim: "rgba(249,115,22,.20)",
	blockerBg: "rgba(249,115,22,.08)",
	blockerBgStrong: "rgba(249,115,22,.14)",

	// Text
	textPrimary: "#EAEAEA",
	textSecondary: "#B0B0AD",
	textMuted: "#7F7F7B",
	textDim: "#62625F",
	textLegend: "#62625F",
	textGhost: "#444441",

	// Borders
	border: "#2D2D2D",
	borderSubtle: "#262626",
	borderFocus: "#3B3B3B",

	// Station status
	statusActive: "#22C55E",
	statusBlocking: "#F97316",
	statusIdle: "#6B7280",
	statusErrored: "#EF4444",
	statusCompleted: "#3B82F6",

	// EKG state colors
	stateUserInput: "#134E4A",
	stateAwaitingInput: "#F97316",
	stateIdle: "#9CA3AF",
	stateThinking: "#10B981",
	stateToolCall: "#A78BFA",
	stateEditing: "#E879F9",
	stateError: "#EF4444",
	stateComplete: "#72E09E",

	// Operation type colors
	opThinking: "#10B981",
	opRead: "#14B8A6",
	opEdit: "#E879F9",
	opWrite: "#A78BFA",
	opBash: "#22D3EE",
	opError: "#EF4444",
} as const;

export const spacing = {
	xs: 4,
	sm: 8,
	md: 12,
	lg: 16,
	xl: 20,
	"2xl": 24,
	"3xl": 32,
	"4xl": 40,
	"5xl": 48,
} as const;

export const radius = {
	sm: 6,
	md: 8,
	lg: 12,
	xl: 14,
	"2xl": 16,
	"3xl": 20,
	pill: 999,
} as const;

export const fontFamily = {
	sans: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Segoe UI', sans-serif",
	mono: "'JetBrains Mono', 'SF Mono', 'Fira Code', 'Consolas', monospace",
} as const;

export const fontSize = {
	"2xs": "10px",
	xs: "11px",
	sm: "12px",
	base: "13px",
	md: "14px",
	lg: "15px",
	xl: "16px",
	"2xl": "20px",
	"3xl": "24px",
	mono: "12px",
} as const;

export const fontWeight = {
	light: "300",
	normal: "400",
	medium: "500",
	semibold: "600",
	bold: "700",
} as const;

export const elevation = {
	none: "none",
	sm: "0 1px 2px rgba(0,0,0,.18)",
	md: "0 8px 20px rgba(0,0,0,.24), 0 2px 6px rgba(0,0,0,.14)",
	lg: "0 16px 36px rgba(0,0,0,.28), 0 4px 10px rgba(0,0,0,.18)",
	xl: "0 24px 48px rgba(0,0,0,.40), 0 8px 16px rgba(0,0,0,.25)",
} as const;

export const transition = {
	fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
	normal: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
	slow: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
	spring: "400ms cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const;

export const glass = {
	bg: "rgba(24,24,24,.80)",
	border: "rgba(255,255,255,.06)",
	blur: "blur(16px)",
} as const;

export const sidebarMetrics = {
	expandedWidth: 288,
	collapsedWidth: 0,
	rowHeight: 38,
	rowInset: 14,
	bodyPadding: 10,
	iconSize: 14,
	dragZoneHeight: 52,
} as const;

export const cardMetrics = {
	minWidth: 340,
	maxWidth: 440,
	gridGap: 18,
	chartMaxHeight: 160,
} as const;

export const settingsMetrics = {
	panelPadding: 20,
	panelGap: 18,
	controlHeight: 38,
} as const;

/** Lookup maps for dynamic color resolution */
export const STATUS_COLORS: Record<string, string> = {
	active: colors.statusActive,
	blocking: colors.statusBlocking,
	idle: colors.statusIdle,
	errored: colors.statusErrored,
	completed: colors.statusCompleted,
};

export const STATE_COLORS: Record<string, string> = {
	user_input: colors.stateUserInput,
	awaiting_input: colors.stateAwaitingInput,
	idle: colors.stateIdle,
	thinking: colors.stateThinking,
	tool_call: colors.stateToolCall,
	editing: colors.stateEditing,
	error: colors.stateError,
	// "complete" shares the Idle row's Y but renders in the distinct complete
	// color so the EKG reads as "session done" rather than "quiet/idle".
	complete: colors.stateComplete,
};

export const OP_COLORS: Record<string, string> = {
	thinking: colors.opThinking,
	read: colors.opRead,
	edit: colors.opEdit,
	write: colors.opWrite,
	bash: colors.opBash,
	error: colors.opError,
};

export const DEPTH_META = {
	full: { label: "Full", bars: 3, desc: "Hear everything the agent thinks and does" },
	headlines: { label: "Headlines", bars: 2, desc: "Phase transitions and outcomes only" },
	silent: { label: "Silent", bars: 0, desc: "Visual only — no audio" },
} as const;

export type Depth = "full" | "headlines" | "silent";
export const DEPTH_CYCLE: Depth[] = ["full", "headlines", "silent"];
