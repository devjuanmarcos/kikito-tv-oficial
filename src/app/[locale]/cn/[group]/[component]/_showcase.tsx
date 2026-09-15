"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  type ColumnDef,
  type SortingState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { AnimatePresence, useScroll, useTransform } from "motion/react";
import { useSearchParams } from "next/navigation";
import React, { useState, useRef, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Globe3D } from "@/components/r3f/3d-globe";
import { CanvasRevealEffect } from "@/components/r3f/canvas-reveal-effect";
import { Accordion } from "@/components/ui/cn/accordion/Accordion";
import { AccordionGroup } from "@/components/ui/cn/accordion-group/AccordionGroup";
import { ActionMenu } from "@/components/ui/cn/action-menu/ActionMenu";
import { ActivityFeed } from "@/components/ui/cn/activity-feed/ActivityFeed";
import { AdvancedBadges } from "@/components/ui/cn/advanced-badges/AdvancedBadges";
import { AdvancedCodeBlock } from "@/components/ui/cn/advanced-code-block/AdvancedCodeBlock";
import { AirpodsMockup } from "@/components/ui/cn/airpods-mockup";
import { Alert } from "@/components/ui/cn/alert/Alert";
import { AlertDialog } from "@/components/ui/cn/alert-dialog/AlertDialog";
import { AnimatedList } from "@/components/ui/cn/animated-list/AnimatedList";
import { AnimatedNoise } from "@/components/ui/cn/animated-noise";
import { AnimatedNumber } from "@/components/ui/cn/animated-number/AnimatedNumber";
import { AnimatedTestimonials } from "@/components/ui/cn/animated-testimonials";
import { AnimatedTooltip } from "@/components/ui/cn/animated-tooltip";
import { Card as AppleCard, Carousel as AppleCarousel } from "@/components/ui/cn/apple-cards-carousel";
import { ArcColorPicker } from "@/components/ui/cn/arc-color-picker/ArcColorPicker";
import { AreaChart } from "@/components/ui/cn/area-chart/AreaChart";
import { AspectRatio } from "@/components/ui/cn/aspect-ratio/AspectRatio";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/cn/attachment";
import { AudioWaveform } from "@/components/ui/cn/audio-waveform/AudioWaveform";
import { AuroraBackground } from "@/components/ui/cn/aurora-background";
import { Autocomplete } from "@/components/ui/cn/autocomplete/Autocomplete";
import { Avatar } from "@/components/ui/cn/avatar/Avatar";
import { AvatarGroup } from "@/components/ui/cn/avatar-group/AvatarGroup";
import { BackgroundBeams } from "@/components/ui/cn/background-beams";
import { BackgroundBeamsWithCollision } from "@/components/ui/cn/background-beams-with-collision";
import { BackgroundBoxes } from "@/components/ui/cn/background-boxes";
import { BackgroundGradientAnimation } from "@/components/ui/cn/background-gradient-animation";
import { BackgroundLines } from "@/components/ui/cn/background-lines";
import { BackgroundRippleEffect } from "@/components/ui/cn/background-ripple-effect";
import { Badge } from "@/components/ui/cn/badge/Badge";
import { BalloonBackground } from "@/components/ui/cn/balloon-background/BalloonBackground";
import { Banner } from "@/components/ui/cn/banner/Banner";
import { BarChart } from "@/components/ui/cn/bar-chart/BarChart";
import { BarCodeGenerator } from "@/components/ui/cn/bar-code-generator";
import { BatteryIndicator } from "@/components/ui/cn/battery-indicator/BatteryIndicator";
import { BeforeEffectButton } from "@/components/ui/cn/before-effect-button/BeforeEffectButton";
import { BentoGrid } from "@/components/ui/cn/bento-grid/BentoGrid";
import { BlurAppear } from "@/components/ui/cn/blur-appear";
import { BorderTrail } from "@/components/ui/cn/border-trail";
import { BottomBlurOut } from "@/components/ui/cn/bottom-blur-out";
import { Breadcrumb } from "@/components/ui/cn/breadcrumb/Breadcrumb";
import { Bubble, BubbleContent, BubbleReactions } from "@/components/ui/cn/bubble";
import { Button } from "@/components/ui/cn/button/Button";
import { ButtonGroup } from "@/components/ui/cn/button-group/ButtonGroup";
import { Calendar } from "@/components/ui/cn/calendar/Calendar";
import { CallToActionButton } from "@/components/ui/cn/call-to-action-button/CallToActionButton";
import { Callout } from "@/components/ui/cn/callout/Callout";
import { Card, CardHeader, CardBody, CardFooter } from "@/components/ui/cn/card/Card";
import {
  CardBody as Card3DBody,
  CardContainer as Card3DContainer,
  CardItem as Card3DItem,
} from "@/components/ui/cn/card-3d";
import { CardHoverEffect } from "@/components/ui/cn/card-hover-effect";
import { CardStack } from "@/components/ui/cn/card-stack/CardStack";
import { Carousel } from "@/components/ui/cn/carousel/Carousel";
import { Chart } from "@/components/ui/cn/chart/Chart";
import type { ChartType } from "@/components/ui/cn/chart/chart.types";
import { ChatBubble } from "@/components/ui/cn/chat-bubble/ChatBubble";
import { Checkbox } from "@/components/ui/cn/checkbox/Checkbox";
import { Checklist } from "@/components/ui/cn/checklist/Checklist";
import { ChipGroup } from "@/components/ui/cn/chip-group/ChipGroup";
import { ClassicPulseSkeleton } from "@/components/ui/cn/classic-pulse/ClassicPulseSkeleton";
import { ClerkBadge } from "@/components/ui/cn/clerk-badge/ClerkBadge";
import { CodeBlock } from "@/components/ui/cn/code-block";
import { CodeCard } from "@/components/ui/cn/code-card/CodeCard";
import { CodeDiff } from "@/components/ui/cn/code-diff/CodeDiff";
import { CodeSnippet } from "@/components/ui/cn/code-snippet/CodeSnippet";
import { CodeStepper } from "@/components/ui/cn/code-stepper/CodeStepper";
import { Collapsible } from "@/components/ui/cn/collapsible/Collapsible";
import { ColorPicker } from "@/components/ui/cn/color-picker/ColorPicker";
import { ColourfulText } from "@/components/ui/cn/colourful-text";
import { Combobox } from "@/components/ui/cn/combobox/Combobox";
import { CometCard } from "@/components/ui/cn/comet-card";
import { Command } from "@/components/ui/cn/command/Command";
import { CommandBar } from "@/components/ui/cn/command-bar/CommandBar";
import { ComparisonTable } from "@/components/ui/cn/comparison-table/ComparisonTable";
import { ConfettiButton } from "@/components/ui/cn/confetti-button/ConfettiButton";
import { ConfirmButton } from "@/components/ui/cn/confirm-button/ConfirmButton";
import { ContainerScroll } from "@/components/ui/cn/container-scroll";
import { ContextCard } from "@/components/ui/cn/context-card/ContextCard";
import { ContextMenu } from "@/components/ui/cn/context-menu/ContextMenu";
import { CookieBanner } from "@/components/ui/cn/cookie-banner/CookieBanner";
import { CopyButton } from "@/components/ui/cn/copy-button/CopyButton";
import { CountdownTimer } from "@/components/ui/cn/countdown-timer/CountdownTimer";
import { CreditCard } from "@/components/ui/cn/credit-card/CreditCard";
import { CurrencyInput } from "@/components/ui/cn/currency-input/CurrencyInput";
import { DarkGradientBackground } from "@/components/ui/cn/dark-gradient-background/DarkGradientBackground";
import { DataGrid } from "@/components/ui/cn/data-grid/DataGrid";
import { DataList } from "@/components/ui/cn/data-list/DataList";
import { DatePicker } from "@/components/ui/cn/date-picker/DatePicker";
import { DateRangePicker } from "@/components/ui/cn/date-range-picker/DateRangePicker";
import { DirectionProvider, useDirection } from "@/components/ui/cn/direction";
import { DirectionAwareHover } from "@/components/ui/cn/direction-aware-hover";
import { Dock } from "@/components/ui/cn/dock/Dock";
import { DonutChart } from "@/components/ui/cn/donut-chart/DonutChart";
import { DotStepper } from "@/components/ui/cn/dot-stepper/DotStepper";
import { DottedGlowBackground } from "@/components/ui/cn/dotted-glow-background";
import { Draggable } from "@/components/ui/cn/draggable/Draggable";
import { DraggableCardBody, DraggableCardContainer } from "@/components/ui/cn/draggable-card";
import { Drawer } from "@/components/ui/cn/drawer/Drawer";
import { DropdownMenu } from "@/components/ui/cn/dropdown-menu/DropdownMenu";
import { DroppableFile } from "@/components/ui/cn/droppable-file/DroppableFile";
import { DualActionButton } from "@/components/ui/cn/dual-action-button/DualActionButton";
import { DynamicCards } from "@/components/ui/cn/dynamic-cards";
import { DynamicIslandNotification } from "@/components/ui/cn/dynamic-island-notification/DynamicIslandNotification";
import { DynamicSquareBackground } from "@/components/ui/cn/dynamic-square-background/DynamicSquareBackground";
import { ElasticSlider } from "@/components/ui/cn/elastic-slider/ElasticSlider";
import { EmptyState } from "@/components/ui/cn/empty-state/EmptyState";
import { EncryptedText } from "@/components/ui/cn/encrypted-text";
import { Equalizer } from "@/components/ui/cn/equalizer";
import { EventCalendar } from "@/components/ui/cn/event-calendar/EventCalendar";
import { EvervaultCard } from "@/components/ui/cn/evervault-card";
import { ExpandableCardList } from "@/components/ui/cn/expandable-card";
import { Fab } from "@/components/ui/cn/fab/Fab";
import { FeatureList } from "@/components/ui/cn/feature-list/FeatureList";
import { FeedbackWidget } from "@/components/ui/cn/feedback-widget/FeedbackWidget";
import { FileUpload } from "@/components/ui/cn/file-upload/FileUpload";
import { FilterBar } from "@/components/ui/cn/filter-bar/FilterBar";
import { FlipCard } from "@/components/ui/cn/flip-card/FlipCard";
import { FlipWords } from "@/components/ui/cn/flip-words";
import { FloatingBar } from "@/components/ui/cn/floating-bar/FloatingBar";
import { FloatingGrowingBanner } from "@/components/ui/cn/floating-growing-banner/FloatingGrowingBanner";
import { FloatingLabelInput } from "@/components/ui/cn/floating-label-input/FloatingLabelInput";
import { FloatingMenu } from "@/components/ui/cn/floating-menu/FloatingMenu";
import { FloatingNav } from "@/components/ui/cn/floating-navbar";
import { FocusCards } from "@/components/ui/cn/focus-cards";
import { FollowCursor } from "@/components/ui/cn/follow-cursor";
import { FollowingPointer } from "@/components/ui/cn/following-pointer";
import {
  Form as RhfForm,
  FormControl as RhfFormControl,
  FormDescription as RhfFormDescription,
  FormField as RhfFormField,
  FormItem as RhfFormItem,
  FormLabel as RhfFormLabel,
  FormMessage as RhfFormMessage,
} from "@/components/ui/cn/form/Form";
import { FormField } from "@/components/ui/cn/form-field/FormField";
import { FunnelChart } from "@/components/ui/cn/funnel-chart/FunnelChart";
import { Gauge } from "@/components/ui/cn/gauge/Gauge";
import { GithubStarsButton } from "@/components/ui/cn/github-stars-button/GithubStarsButton";
import { GlareCard } from "@/components/ui/cn/glare-card";
import { GlassCard } from "@/components/ui/cn/glass-card/GlassCard";
import { GlowCard } from "@/components/ui/cn/glow-card/GlowCard";
import { GlowText } from "@/components/ui/cn/glow-text";
import { GlowingEffect } from "@/components/ui/cn/glowing-effect";
import { GlowingStarsCard, GlowingStarsDescription, GlowingStarsTitle } from "@/components/ui/cn/glowing-stars-card";
import { GooeyInput } from "@/components/ui/cn/gooey-input";
import { GoogleGeminiEffect } from "@/components/ui/cn/google-gemini-effect";
import { GradientBorder } from "@/components/ui/cn/gradient-border/GradientBorder";
import { GridPattern } from "@/components/ui/cn/grid-pattern/GridPattern";
import { GrowingButton } from "@/components/ui/cn/growing-button/GrowingButton";
import { GrowingSearch } from "@/components/ui/cn/growing-search/GrowingSearch";
import { HeadlessTable } from "@/components/ui/cn/headless-table";
import { HeroHighlight, Highlight } from "@/components/ui/cn/hero-highlight";
import { HeroParallax } from "@/components/ui/cn/hero-parallax";
import { HoverBorderGradient } from "@/components/ui/cn/hover-border-gradient";
import { HoverCard } from "@/components/ui/cn/hover-card/HoverCard";
import { HoverEffectCard } from "@/components/ui/cn/hover-effect-card/HoverEffectCard";
import { IconBox } from "@/components/ui/cn/icon-box/IconBox";
import { ImageCompare } from "@/components/ui/cn/image-compare/ImageCompare";
import { ImageCropper } from "@/components/ui/cn/image-cropper/ImageCropper";
import { ImageViewer } from "@/components/ui/cn/image-viewer/ImageViewer";
import { ImagesBadge } from "@/components/ui/cn/images-badge";
import { ImagesSlider } from "@/components/ui/cn/images-slider";
import { InfiniteMovingCards } from "@/components/ui/cn/infinite-moving-cards";
import { InfiniteScroll } from "@/components/ui/cn/infinite-scroll/InfiniteScroll";
import { InlineCode } from "@/components/ui/cn/inline-code/InlineCode";
import { InlineEdit } from "@/components/ui/cn/inline-edit/InlineEdit";
import { Input } from "@/components/ui/cn/input/Input";
import { InputGroup } from "@/components/ui/cn/input-group/InputGroup";
import {
  Item,
  ItemGroup,
  ItemSeparator,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
} from "@/components/ui/cn/item";
import { JsonViewer } from "@/components/ui/cn/json-viewer/JsonViewer";
import { Kanban } from "@/components/ui/cn/kanban/Kanban";
import { Kbd, KbdSequence } from "@/components/ui/cn/kbd";
import { Keyboard } from "@/components/ui/cn/keyboard";
import { KeyboardShortcuts } from "@/components/ui/cn/keyboard-shortcuts/KeyboardShortcuts";
import { Label } from "@/components/ui/cn/label/Label";
import { LampContainer } from "@/components/ui/cn/lamp-container";
import { LaptopMockup } from "@/components/ui/cn/laptop-mockup";
import { LayoutGrid } from "@/components/ui/cn/layout-grid";
import { LayoutTextFlip } from "@/components/ui/cn/layout-text-flip";
import { Lens } from "@/components/ui/cn/lens";
import { LightBeam } from "@/components/ui/cn/light-beam";
import { LineChart } from "@/components/ui/cn/line-chart/LineChart";
import { LinkPreview } from "@/components/ui/cn/link-preview";
import { LogViewer } from "@/components/ui/cn/log-viewer/LogViewer";
import { MacDock } from "@/components/ui/cn/mac-dock/MacDock";
import { MacOsContextMenu } from "@/components/ui/cn/mac-os-context-menu/MacOsContextMenu";
import { MacOsDropdown } from "@/components/ui/cn/mac-os-dropdown/MacOsDropdown";
import { MacbookScroll } from "@/components/ui/cn/macbook-scroll";
import { MagneticButton } from "@/components/ui/cn/magnetic-button/MagneticButton";
import { MarkdownRenderer } from "@/components/ui/cn/markdown-renderer/MarkdownRenderer";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/cn/marker";
import { MarqueeText } from "@/components/ui/cn/marquee-text/MarqueeText";
import { MaskContainer } from "@/components/ui/cn/mask-container";
import { Masonry } from "@/components/ui/cn/masonry/Masonry";
import { MediaPlayer } from "@/components/ui/cn/media-player/MediaPlayer";
import { Menubar } from "@/components/ui/cn/menubar";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/cn/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/cn/message-scroller";
import { MetricCard } from "@/components/ui/cn/metric-card/MetricCard";
import { MiniMap } from "@/components/ui/cn/mini-map/MiniMap";
import { Modal, ModalBody, ModalFooter } from "@/components/ui/cn/modal/Modal";
import { Modern3dKbd } from "@/components/ui/cn/modern-3d-kbd/Modern3dKbd";
import { ModernAnimatedButton } from "@/components/ui/cn/modern-animated-button/ModernAnimatedButton";
import {
  BookCoverDescription,
  BookCoverHeader,
  BookCoverTitle,
  ModernBookCover,
} from "@/components/ui/cn/modern-book-cover";
import { ModernDetailedKbd } from "@/components/ui/cn/modern-detailed-kbd/ModernDetailedKbd";
import { ModernGlassyAlert } from "@/components/ui/cn/modern-glassy-alert/ModernGlassyAlert";
import { ModernInnerShadowCard } from "@/components/ui/cn/modern-inner-shadow/ModernInnerShadowCard";
import { ModernSimpleBadges } from "@/components/ui/cn/modern-simple-badges/ModernSimpleBadges";
import { ModernSimpleQuote } from "@/components/ui/cn/modern-simple-quote/ModernSimpleQuote";
import { ModulInspiredToc } from "@/components/ui/cn/modul-inspired-toc/ModulInspiredToc";
import { MorphingText } from "@/components/ui/cn/morphing-text/MorphingText";
import { MovingBands } from "@/components/ui/cn/moving-bands";
import { MovingBorderButton } from "@/components/ui/cn/moving-border";
import { MultiAccordion } from "@/components/ui/cn/multi-accordion/MultiAccordion";
import { MultiSelect } from "@/components/ui/cn/multi-select/MultiSelect";
import { MultiStepLoader } from "@/components/ui/cn/multi-step-loader";
import { NativeSelect } from "@/components/ui/cn/native-select/NativeSelect";
import { HoveredLink, Menu, MenuItem, ProductItem } from "@/components/ui/cn/navbar-menu";
import { NavigationMenu as CnNavigationMenu } from "@/components/ui/cn/navigation-menu/NavigationMenu";
import { NewsletterForm } from "@/components/ui/cn/newsletter-form/NewsletterForm";
import { NoiseBackground } from "@/components/ui/cn/noise-background";
import { NoteCard } from "@/components/ui/cn/note-card/NoteCard";
import { NoticeBar } from "@/components/ui/cn/notice-bar/NoticeBar";
import { NotificationBell } from "@/components/ui/cn/notification-bell/NotificationBell";
import { NotificationCard } from "@/components/ui/cn/notification-card/NotificationCard";
import { NumberInput } from "@/components/ui/cn/number-input/NumberInput";
import { NumberPad } from "@/components/ui/cn/number-pad/NumberPad";
import { OnboardingTour } from "@/components/ui/cn/onboarding-tour/OnboardingTour";
import { OtpInput } from "@/components/ui/cn/otp-input/OtpInput";
import { Pagination } from "@/components/ui/cn/pagination/Pagination";
import { ParallaxScroll } from "@/components/ui/cn/parallax-scroll";
import { ParticleField } from "@/components/ui/cn/particle-field/ParticleField";
import { PasswordInput } from "@/components/ui/cn/password-input/PasswordInput";
import { PasswordStrength } from "@/components/ui/cn/password-strength/PasswordStrength";
import { PhoneInput } from "@/components/ui/cn/phone-input/PhoneInput";
import { PieChart } from "@/components/ui/cn/pie-chart/PieChart";
import { PillSwitchTheme } from "@/components/ui/cn/pill-switch-theme/PillSwitchTheme";
import type { PinNote } from "@/components/ui/cn/pin-board/pin-board.types";
import { PinBoard } from "@/components/ui/cn/pin-board/PinBoard";
import { PinContainer } from "@/components/ui/cn/pin-container";
import { Ping } from "@/components/ui/cn/ping/Ping";
import { PlaceholdersAndVanishInput } from "@/components/ui/cn/placeholders-and-vanish-input";
import { PointerHighlight } from "@/components/ui/cn/pointer-highlight";
import { Popover } from "@/components/ui/cn/popover/Popover";
import { PriceTable } from "@/components/ui/cn/price-table/PriceTable";
import { PricingCard } from "@/components/ui/cn/pricing-card/PricingCard";
import { PricingToggle } from "@/components/ui/cn/pricing-toggle/PricingToggle";
import { Progress } from "@/components/ui/cn/progress/Progress";
import { ProgressRing } from "@/components/ui/cn/progress-ring/ProgressRing";
import { ProgressSteps } from "@/components/ui/cn/progress-steps/ProgressSteps";
import { QrCodeGenerator } from "@/components/ui/cn/qr-code-generator";
import { QuickActions } from "@/components/ui/cn/quick-actions/QuickActions";
import { QuoteBlock } from "@/components/ui/cn/quote-block/QuoteBlock";
import { RadarChart } from "@/components/ui/cn/radar-chart/RadarChart";
import { RadialBarChart } from "@/components/ui/cn/radial-bar-chart/RadialBarChart";
import { Radio, RadioGroup } from "@/components/ui/cn/radio/Radio";
import { RangeSlider } from "@/components/ui/cn/range-slider/RangeSlider";
import { Rating } from "@/components/ui/cn/rating/Rating";
import { RatingInput } from "@/components/ui/cn/rating-input/RatingInput";
import { ReadMore } from "@/components/ui/cn/read-more/ReadMore";
import { ReceiptCard } from "@/components/ui/cn/receipt-card/ReceiptCard";
import { RecursiveTree } from "@/components/ui/cn/recursive-tree/RecursiveTree";
import { Resizable } from "@/components/ui/cn/resizable/Resizable";
import {
  Navbar as ResizableNavbar,
  NavBody as ResizableNavBody,
  NavItems as ResizableNavItems,
  MobileNav as ResizableMobileNav,
  MobileNavHeader as ResizableMobileNavHeader,
  MobileNavMenu as ResizableMobileNavMenu,
  MobileNavToggle as ResizableMobileNavToggle,
  NavbarLogo as ResizableNavbarLogo,
  NavbarButton as ResizableNavbarButton,
} from "@/components/ui/cn/resizable-navbar";
import { Ribbon } from "@/components/ui/cn/ribbon/Ribbon";
import { RichSelect } from "@/components/ui/cn/rich-select/RichSelect";
import { RichTooltip } from "@/components/ui/cn/rich-tooltip/RichTooltip";
import { ScrambleHover } from "@/components/ui/cn/scramble-hover";
import { ScrollArea } from "@/components/ui/cn/scroll-area/ScrollArea";
import { ScrollProgress } from "@/components/ui/cn/scroll-progress/ScrollProgress";
import { ScrollReveal } from "@/components/ui/cn/scroll-reveal/ScrollReveal";
import { ScrollSpy } from "@/components/ui/cn/scroll-spy/ScrollSpy";
import { ScrollTimeline } from "@/components/ui/cn/scroll-timeline/ScrollTimeline";
import { SearchInput } from "@/components/ui/cn/search-input/SearchInput";
import { SegmentedControl } from "@/components/ui/cn/segmented-control/SegmentedControl";
import { Select } from "@/components/ui/cn/select/Select";
import { Separator } from "@/components/ui/cn/separator/Separator";
import { SettingsPanel } from "@/components/ui/cn/settings-panel/SettingsPanel";
import { SkeletonShinyGradient } from "@/components/ui/cn/shiny-gradient/SkeletonShinyGradient";
import { ShinyRotatingBorderButton } from "@/components/ui/cn/shiny-rotating-border-button/ShinyRotatingBorderButton";
import { ShootingStars } from "@/components/ui/cn/shooting-stars";
import { ShortcutKey } from "@/components/ui/cn/shortcut-key/ShortcutKey";
import { SideMenuSmoothHover } from "@/components/ui/cn/side-menu-smooth-hover/SideMenuSmoothHover";
import { SidePanel } from "@/components/ui/cn/side-panel/SidePanel";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/cn/sidebar";
import { SignaturePad } from "@/components/ui/cn/signature-pad/SignaturePad";
import { SimpleAlert } from "@/components/ui/cn/simple-alert/SimpleAlert";
import { SimpleModernSlider } from "@/components/ui/cn/simple-modern-slider/SimpleModernSlider";
import { SimpleWithCta } from "@/components/ui/cn/simple-with-cta/SimpleWithCta";
import { Skeleton } from "@/components/ui/cn/skeleton/Skeleton";
import { SkillBar } from "@/components/ui/cn/skill-bar/SkillBar";
import { SlideInOnScroll } from "@/components/ui/cn/slide-in-on-scroll";
import { Slider } from "@/components/ui/cn/slider/Slider";
import { SmartphoneMockup } from "@/components/ui/cn/smartphone-mockup";
import { SortableList } from "@/components/ui/cn/sortable-list/SortableList";
// Componentes 3D (R3F): importados pelo shim de fronteira, nunca de @/components/ui/cn/* direto.
// A augmentação global de JSX do @react-three/fiber quebra tsc no app inteiro — ver src/components/r3f/README.md.
import { SparklesCore } from "@/components/ui/cn/sparkles";
import { Sparkline } from "@/components/ui/cn/sparkline/Sparkline";
import { Spinner } from "@/components/ui/cn/spinner/Spinner";
import { SpinnerLoader } from "@/components/ui/cn/spinner-loader/SpinnerLoader";
import { SplitButton } from "@/components/ui/cn/split-button/SplitButton";
import { Spotlight } from "@/components/ui/cn/spotlight/Spotlight";
import { SpotlightNew } from "@/components/ui/cn/spotlight-new";
import { SpotlightSearch } from "@/components/ui/cn/spotlight-search/SpotlightSearch";
import { SquigglyText } from "@/components/ui/cn/squiggly-text";
import { SquishPricingCard } from "@/components/ui/cn/squish-pricing-card/SquishPricingCard";
import { StarsBackground } from "@/components/ui/cn/stars-background";
import { Stat } from "@/components/ui/cn/stat/Stat";
import { StatsCard } from "@/components/ui/cn/stats-card/StatsCard";
import { StatusBadge } from "@/components/ui/cn/status-badge/StatusBadge";
import { StatusPage } from "@/components/ui/cn/status-page/StatusPage";
import { StepForm } from "@/components/ui/cn/step-form/StepForm";
import { Stepper, useStepper } from "@/components/ui/cn/stepper/Stepper";
import { StickyBanner } from "@/components/ui/cn/sticky-banner";
import { StickyScroll } from "@/components/ui/cn/sticky-scroll";
import { Stopwatch } from "@/components/ui/cn/stopwatch/Stopwatch";
import { SurveyForm } from "@/components/ui/cn/survey-form/SurveyForm";
import { SwipeCard } from "@/components/ui/cn/swipe-card/SwipeCard";
import { Switch } from "@/components/ui/cn/switch/Switch";
import { DataTable } from "@/components/ui/cn/table/Table";
import { TableOfContents } from "@/components/ui/cn/table-of-contents/TableOfContents";
import { Tabs, TabPanel } from "@/components/ui/cn/tabs/Tabs";
import { Tag } from "@/components/ui/cn/tag/Tag";
import { TagCloud } from "@/components/ui/cn/tag-cloud/TagCloud";
import { TagInput } from "@/components/ui/cn/tag-input/TagInput";
import { TerminalBlock } from "@/components/ui/cn/terminal-block/TerminalBlock";
import { TerminalTypewriter } from "@/components/ui/cn/terminal-typewriter";
import { TestimonyCard } from "@/components/ui/cn/testimony-card/TestimonyCard";
import { TextEditor } from "@/components/ui/cn/text-editor/TextEditor";
import type { TextEffectType } from "@/components/ui/cn/text-effect/text-effect.types";
import { TextEffect } from "@/components/ui/cn/text-effect/TextEffect";
import { TextGenerate } from "@/components/ui/cn/text-generate";
import { TextGradient } from "@/components/ui/cn/text-gradient/TextGradient";
import { TextHoverEffect } from "@/components/ui/cn/text-hover-effect";
import { TextRevealCard, TextRevealCardDescription, TextRevealCardTitle } from "@/components/ui/cn/text-reveal-card";
import { TextShine } from "@/components/ui/cn/text-shine/TextShine";
import { TextWave } from "@/components/ui/cn/text-wave/TextWave";
import { Textarea } from "@/components/ui/cn/textarea/Textarea";
import { ThemeSelector } from "@/components/ui/cn/theme-selector/ThemeSelector";
import { ThemeSwitcher } from "@/components/ui/cn/theme-switcher/ThemeSwitcher";
import { ThreeDMarquee } from "@/components/ui/cn/three-d-marquee";
import { ThreeDotSimpleLoader } from "@/components/ui/cn/three-dot-simple-loader/ThreeDotSimpleLoader";
import { TiltCard } from "@/components/ui/cn/tilt-card/TiltCard";
import { TimePicker } from "@/components/ui/cn/time-picker/TimePicker";
import { Timeline } from "@/components/ui/cn/timeline/Timeline";
import { TimelineProgress } from "@/components/ui/cn/timeline-progress/TimelineProgress";
import { ToastProvider, useToast } from "@/components/ui/cn/toast/Toast";
import { Toggle } from "@/components/ui/cn/toggle/Toggle";
import { ToggleGroup } from "@/components/ui/cn/toggle-group/ToggleGroup";
import { ColorsTokens } from "@/components/ui/cn/tokens/ColorsTokens";
import { TypographyTokens } from "@/components/ui/cn/tokens/TypographyTokens";
import { Tooltip } from "@/components/ui/cn/tooltip/Tooltip";
import { TooltipCard } from "@/components/ui/cn/tooltip-card";
import { TrailingImages } from "@/components/ui/cn/trailing-images";
import { TreeTable } from "@/components/ui/cn/tree-table/TreeTable";
import { TreeView } from "@/components/ui/cn/tree-view/TreeView";
import { Typewriter } from "@/components/ui/cn/typewriter/Typewriter";
import { UserCard } from "@/components/ui/cn/user-card/UserCard";
import { VariableFontCursor } from "@/components/ui/cn/variable-font-cursor";
import { VercelNavigation } from "@/components/ui/cn/vercel-navigation/VercelNavigation";
import { VerticalNav } from "@/components/ui/cn/vertical-nav/VerticalNav";
import { VideoCard } from "@/components/ui/cn/video-card/VideoCard";
import { VirtualList } from "@/components/ui/cn/virtual-list/VirtualList";
import { Vortex } from "@/components/ui/cn/vortex";
import { WarpBackground } from "@/components/ui/cn/warp-background/WarpBackground";
import { WavyBackground } from "@/components/ui/cn/wavy-background";
import { WavyLine } from "@/components/ui/cn/wavy-line";
import { WebcamPixelGrid } from "@/components/ui/cn/webcam-pixel-grid";
import { WindowFrame } from "@/components/ui/cn/window-frame/WindowFrame";
import { WobbleCard } from "@/components/ui/cn/wobble-card";
import { WordCounter } from "@/components/ui/cn/word-counter/WordCounter";
import { WordListSwap } from "@/components/ui/cn/word-list-swap";
import { WorldMap } from "@/components/ui/cn/world-map";
import { useAutoScroll } from "@/hooks/cn/use-auto-scroll";
import { useBattery } from "@/hooks/cn/use-battery";
import { useBluetooth } from "@/hooks/cn/use-bluetooth";
import { useOnClickOutside } from "@/hooks/cn/use-click-outside";
import { useCookies } from "@/hooks/cn/use-cookies";
import { useCopyToClipboard } from "@/hooks/cn/use-copy-to-clipboard";
import { useCounter } from "@/hooks/cn/use-counter";
import { useDebounce } from "@/hooks/cn/use-debounce";
import { useDropZone } from "@/hooks/cn/use-drop-zone";
import { useEventCallback } from "@/hooks/cn/use-event-callback";
import { useEventListener } from "@/hooks/cn/use-event-listener";
import { useFirstVisit } from "@/hooks/cn/use-first-visit";
import { useGeolocation } from "@/hooks/cn/use-geolocation";
import { useHistory } from "@/hooks/cn/use-history";
import { useInView } from "@/hooks/cn/use-in-view";
import { useInputValue } from "@/hooks/cn/use-input-value";
import { useIsomorphicLayoutEffect } from "@/hooks/cn/use-isomorphic-layout-effect";
import { useKeyPress } from "@/hooks/cn/use-key-press";
import { useKonamiCode } from "@/hooks/cn/use-konami-code";
import { useLocalStorage } from "@/hooks/cn/use-local-storage";
import { useLocation } from "@/hooks/cn/use-location";
import { useMeasure } from "@/hooks/cn/use-measure";
import { useMemory } from "@/hooks/cn/use-memory";
import { useMouse } from "@/hooks/cn/use-mouse";
import { useNetworkStatus } from "@/hooks/cn/use-network-status";
import { useOnlineStatus } from "@/hooks/cn/use-online-status";
import { useRerender } from "@/hooks/cn/use-rerender";
import { useSessionStorage } from "@/hooks/cn/use-session-storage";
import { useSpeechSynthesis } from "@/hooks/cn/use-speech-synthesis";
import { useStep } from "@/hooks/cn/use-step";
import { useStopwatch } from "@/hooks/cn/use-stopwatch";
import { useThrottle } from "@/hooks/cn/use-throttle";
import { useVideo } from "@/hooks/cn/use-video";
import { useWindowScrollPosition } from "@/hooks/cn/use-window-scroll-position";
import { useWindowSize } from "@/hooks/cn/use-window-size";

interface ShowcaseProps {
  group: string;
  component: string;
}

function Frame({
  children,
  label,
  noPad,
  align = "center",
}: {
  children: React.ReactNode;
  label?: string;
  noPad?: boolean;
  align?: "center" | "start" | "stretch";
}) {
  return (
    <div className="mb-4">
      {label && <p className="text-body-caption font-semibold text-faint uppercase tracking-[0.08em] mb-2">{label}</p>}
      <div
        className={`rounded-(--radius-lg) border border-rule bg-raised ${noPad ? "" : "p-8"} flex ${align === "center" ? "items-center justify-center" : align === "start" ? "items-start justify-start" : "items-stretch"} min-h-[140px]`}
      >
        {children}
      </div>
    </div>
  );
}

function ShowcaseSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-10 first:mt-0">
      <h2 className="text-body-caption font-bold uppercase tracking-[0.1em] text-faint/60 mb-4 pb-2 border-b border-rule">
        {title}
      </h2>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

/* ── Per-component demos ── */

function AutocompleteDemo() {
  const opts = [
    { value: "react", label: "React" },
    { value: "vue", label: "Vue" },
    { value: "svelte", label: "Svelte" },
    { value: "angular", label: "Angular" },
    { value: "solid", label: "SolidJS" },
    { value: "qwik", label: "Qwik" },
  ];
  return (
    <div className="w-72 flex flex-col gap-6">
      <Frame label="Default">
        <Autocomplete options={opts} placeholder="Search framework…" className="w-full" />
      </Frame>
      <Frame label="With label">
        <Autocomplete options={opts} label="Framework" placeholder="Pick one…" className="w-full" />
      </Frame>
    </div>
  );
}

function ColorPickerDemo() {
  const [color, setColor] = useState("#22c55e");
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Swatches + hex input">
        <ColorPicker />
      </Frame>
      <Frame label="Controlado + disabled">
        <div className="flex items-center gap-6">
          <ColorPicker value={color} onChange={setColor} />
          <ColorPicker defaultValue="#8b5cf6" disabled />
        </div>
      </Frame>
    </div>
  );
}

function ArcColorPickerDemo() {
  const [color, setColor] = useState("hsla(220, 100%, 50%, 1)");
  return (
    <Frame label="Slider 2-eixos (matiz × opacidade) + grão + swatches">
      <ArcColorPicker value={color} onChange={setColor} />
    </Frame>
  );
}

function ComboboxDemo() {
  const opts = [
    { value: "design", label: "Design" },
    { value: "dev", label: "Development" },
    { value: "product", label: "Product" },
    { value: "marketing", label: "Marketing" },
    { value: "sales", label: "Sales" },
  ];
  const grouped = [
    { value: "figma", label: "Figma", group: "Design", icon: <span aria-hidden="true">🎨</span> },
    { value: "sketch", label: "Sketch", group: "Design", icon: <span aria-hidden="true">💎</span> },
    { value: "react", label: "React", group: "Development", icon: <span aria-hidden="true">⚛️</span> },
    { value: "node", label: "Node.js", group: "Development", icon: <span aria-hidden="true">🟢</span> },
    { value: "figstack", label: "Figstack", group: "Product", icon: <span aria-hidden="true">📦</span> },
  ];
  return (
    <div className="w-80 flex flex-col gap-6">
      <Frame label="Multi-select">
        <Combobox options={opts} placeholder="Select teams…" className="w-full" />
      </Frame>
      <Frame label="Single (maxSelected=1)">
        <Combobox options={opts} placeholder="Select one team…" maxSelected={1} className="w-full" />
      </Frame>
      <Frame label="Grupos + ícone por opção">
        <Combobox options={grouped} placeholder="Select tools…" className="w-full" />
      </Frame>
    </div>
  );
}

function DatePickerDemo() {
  return (
    <div className="w-80 flex flex-col gap-6">
      <Frame label="Date only">
        <DatePicker label="Event date" className="w-full" />
      </Frame>
      <Frame label="Date + time">
        <DatePicker label="Scheduled at" showTime className="w-full" />
      </Frame>
    </div>
  );
}

function FileUploadDemo() {
  return (
    <div className="w-96 flex flex-col gap-6">
      <Frame label="Dropzone">
        <FileUpload
          multiple
          accept=".png,.jpg,.pdf"
          hint="PNG, JPG or PDF — max 5 MB"
          maxSize={5 * 1024 * 1024}
          className="w-full"
        />
      </Frame>
      <Frame label="Button">
        <FileUpload variant="button" multiple className="w-full" />
      </Frame>
    </div>
  );
}

function DroppableFileDemo() {
  return (
    <Frame label="Arraste imagens ou PDFs — pré-visualização por item (thumbnail real)" align="start">
      <DroppableFile onFilesChange={(files) => console.log("files", files)} />
    </Frame>
  );
}

function FilterBarDemo() {
  const opts = [
    { value: "all", label: "All", count: 24 },
    { value: "active", label: "Active", count: 12 },
    { value: "pending", label: "Pending", count: 8 },
    { value: "closed", label: "Closed", count: 4 },
  ];
  return (
    <div className="w-full flex flex-col gap-6">
      <Frame label="Multi-select">
        <FilterBar options={opts} defaultValue={["active"]} />
      </Frame>
      <Frame label="Single select">
        <FilterBar options={opts} multiSelect={false} defaultValue={["all"]} />
      </Frame>
    </div>
  );
}

function AnimatedNumberDemo() {
  const [val, setVal] = useState(1234567);
  return (
    <Frame label="Click to animate">
      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-12 items-end">
          <AnimatedNumber value={val} className="text-[3rem] font-bold text-foreground tabular-nums" />
          <AnimatedNumber
            value={val / 10}
            format={(v) => `${v.toFixed(1)}%`}
            className="text-heading-03 font-bold text-patina tabular-nums"
          />
          <AnimatedNumber
            value={val / 100}
            format={(v) => `#${Math.round(v)}`}
            className="text-heading-03 font-bold text-kinpaku tabular-nums"
          />
        </div>
        <Button onClick={() => setVal((v) => (v === 1234567 ? 9876543 : 1234567))} intent="primary" size="sm">
          Toggle value
        </Button>
      </div>
    </Frame>
  );
}

function CardStackDemo() {
  const cards = [
    {
      id: "a",
      content: (
        <div className="rounded-(--radius-lg) bg-patina text-patina-fg p-6 h-40 w-64 flex flex-col justify-between">
          <p className="text-body-caption opacity-70">Project Alpha</p>
          <p className="text-body-title font-bold">Q4 Launch Ready</p>
        </div>
      ),
    },
    {
      id: "b",
      content: (
        <div className="rounded-(--radius-lg) bg-kinpaku text-kinpaku-fg p-6 h-40 w-64 flex flex-col justify-between">
          <p className="text-body-caption opacity-70">Project Beta</p>
          <p className="text-body-title font-bold">In Review</p>
        </div>
      ),
    },
    {
      id: "c",
      content: (
        <div className="rounded-(--radius-lg) bg-violet text-violet-fg p-6 h-40 w-64 flex flex-col justify-between">
          <p className="text-body-caption opacity-70">Project Gamma</p>
          <p className="text-body-title font-bold">Planned</p>
        </div>
      ),
    },
  ];
  return (
    <div className="flex flex-col w-full">
      <ShowcaseSection title="Auto-play (3s)">
        <Frame label="Auto-play (3s)">
          <CardStack cards={cards} autoPlay interval={3000} />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Manual — click or press Enter/Space">
        <Frame label="Click or keyboard to advance">
          <CardStack cards={cards} />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function CarouselDemo() {
  const items = [
    {
      id: "1",
      content: (
        <div className="rounded-(--radius-lg) bg-patina-soft border border-patina h-48 w-full flex items-center justify-center text-patina text-body-title font-bold">
          Slide 1
        </div>
      ),
    },
    {
      id: "2",
      content: (
        <div className="rounded-(--radius-lg) bg-kinpaku-soft border border-kinpaku h-48 w-full flex items-center justify-center text-kinpaku text-body-title font-bold">
          Slide 2
        </div>
      ),
    },
    {
      id: "3",
      content: (
        <div className="rounded-(--radius-lg) bg-violet-soft border border-violet h-48 w-full flex items-center justify-center text-violet text-body-title font-bold">
          Slide 3
        </div>
      ),
    },
    {
      id: "4",
      content: (
        <div className="rounded-(--radius-lg) bg-rose-soft border border-rose h-48 w-full flex items-center justify-center text-rose text-body-title font-bold">
          Slide 4
        </div>
      ),
    },
  ];
  return (
    <div className="flex flex-col w-full">
      <ShowcaseSection title="Horizontal with dots">
        <Frame label="Horizontal with dots">
          <Carousel items={items} className="w-80" />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Vertical — needs an explicit height on the carousel itself">
        <Frame label="Vertical with dots">
          <Carousel items={items} orientation="vertical" className="w-80 h-56" />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Counter indicator">
        <Frame label='indicator="counter" (minimal gallery style)'>
          <Carousel items={items} indicator="counter" className="w-80" />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function MarkdownRendererDemo() {
  const md = `# Heading 1\n\nRegular paragraph with **bold** and *italic* text, plus \`inline code\`.\n\n## Code block\n\n\`\`\`\nconst cls = cn('bg-patina', active && 'text-patina-fg')\n\`\`\`\n\n> Blockquote with context\n\n- List item one\n- List item two\n- List item three\n\n## Table\n\n| Token | Value |\n| --- | --- |\n| \`--radius-sm\` | 6px |\n| \`--radius-md\` | 8px |`;
  return (
    <Frame label="Markdown → styled HTML">
      <MarkdownRenderer content={md} className="max-w-lg w-full" />
    </Frame>
  );
}

function MultiAccordionDemo() {
  const items = [
    {
      id: "1",
      title: "What is Kikito CN?",
      content: "A Tailwind v4 component library with semantic token aliases and zero CSS Modules.",
    },
    {
      id: "2",
      title: "How do I install?",
      content:
        "Copy components to your ui/ directory, add the token bridge to globals.css, import cn() from @/lib/utils.",
    },
    {
      id: "3",
      title: "Does it support dark mode?",
      content: "Yes — all tokens adapt via CSS custom properties. Toggle .dark on the root element.",
    },
  ];
  const intentItems = [
    { id: "1", title: "Primary intent", content: 'This item uses intent="primary".', intent: "primary" as const },
    { id: "2", title: "Success intent", content: 'This item uses intent="success".', intent: "success" as const },
    { id: "3", title: "Danger intent", content: 'This item uses intent="danger".', intent: "danger" as const },
    { id: "4", title: "Tertiary intent", content: 'This item uses intent="tertiary".', intent: "tertiary" as const },
    {
      id: "5",
      title: "Quaternary intent",
      content: 'This item uses intent="quaternary".',
      intent: "quaternary" as const,
    },
  ];
  return (
    <div className="w-full max-w-lg flex flex-col gap-6">
      <Frame label="Default (multiple open)">
        <MultiAccordion items={items} className="w-full" />
      </Frame>
      <Frame label="Per-item intents">
        <MultiAccordion items={intentItems} className="w-full" />
      </Frame>
      <Frame label="Variant: bordered">
        <MultiAccordion items={items} variant="bordered" className="w-full" />
      </Frame>
      <Frame label="Variant: flush">
        <MultiAccordion items={items} variant="flush" className="w-full" />
      </Frame>
    </div>
  );
}

function ScrollTimelineDemo() {
  const events = [
    { id: "1", title: "Project Kickoff", date: "Jan 2024", description: "Team assembled, goals defined." },
    { id: "2", title: "Design Phase", date: "Feb 2024", description: "Wireframes and tokens established." },
    { id: "3", title: "Dev Sprint", date: "Mar 2024", description: "Core components built and tested." },
    { id: "4", title: "Beta Release", date: "Apr 2024", description: "Soft launch to internal stakeholders." },
  ];
  return (
    <Frame label="Alternating layout">
      <ScrollTimeline events={events} orientation="alternating" className="w-full" />
    </Frame>
  );
}

function SparklineDemo() {
  const data = [12, 24, 18, 36, 28, 42, 38, 55, 48, 60];
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Area">
        <Sparkline data={data} type="area" width={200} height={60} color="var(--ks-primary)" />
      </Frame>
      <Frame label="Line">
        <Sparkline data={data} type="line" width={200} height={60} color="var(--ks-violet)" />
      </Frame>
      <Frame label="Bar">
        <Sparkline data={data} type="bar" width={200} height={60} color="var(--ks-kinpaku)" />
      </Frame>
    </div>
  );
}

function DataGridDemo() {
  const columns = [
    { key: "name", header: "Name", sortable: true },
    { key: "role", header: "Role", sortable: true },
    { key: "status", header: "Status", sortable: false },
    { key: "score", header: "Score", sortable: true },
  ];
  const rows = [
    { id: "1", name: "Alice Chen", role: "Engineer", status: "Active", score: 98 },
    { id: "2", name: "Bob Tanaka", role: "Designer", status: "Active", score: 87 },
    { id: "3", name: "Carol Davis", role: "PM", status: "Away", score: 92 },
    { id: "4", name: "David Kim", role: "Engineer", status: "Inactive", score: 74 },
    { id: "5", name: "Eva Rodriguez", role: "Designer", status: "Active", score: 95 },
  ];
  return (
    <Frame label="Sortable + selectable + striped">
      <DataGrid columns={columns} rows={rows} selectable striped className="w-full" />
    </Frame>
  );
}

function DataListDemo() {
  const items = [
    { label: "Version", value: "0.1.0" },
    { label: "License", value: "MIT" },
    { label: "Language", value: "TypeScript" },
    { label: "Runtime", value: "React 18+" },
  ];
  return (
    <div className="w-full flex flex-col gap-6">
      <Frame label="Horizontal">
        <DataList items={items} layout="horizontal" className="w-full max-w-sm" />
      </Frame>
      <Frame label="Grid + bordered + striped">
        <DataList items={items} layout="grid" bordered striped className="w-full max-w-sm" />
      </Frame>
    </div>
  );
}

function DirectionDemoInner() {
  const dir = useDirection();
  return (
    <div className="border border-rule rounded-(--radius-md) p-(--spacing-lg) bg-raised w-full max-w-sm">
      <p className="text-body-caption text-faint mb-(--spacing-md)">
        useDirection() → <strong className="text-foreground">&quot;{dir}&quot;</strong>
      </p>
      <div className="flex items-center gap-(--spacing-sm) ps-(--spacing-md) border-s-(length:--border-width-base) border-patina">
        <span className="w-8 h-8 rounded-(--radius-sm) bg-patina-soft flex items-center justify-center text-patina shrink-0">
          ★
        </span>
        <span className="text-body-callout text-foreground text-start flex-1">
          Ícone e texto seguem a ordem/alinhamento via flex + propriedades lógicas (ps-*/border-s/text-start).
        </span>
      </div>
    </div>
  );
}

function DirectionDemo() {
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="LTR / RTL ao vivo">
        <Frame label="alterna a direção — repare na ordem/alinhamento do ícone e texto">
          <div className="flex flex-col gap-(--spacing-lg) items-start">
            <ToggleGroup
              items={[
                { value: "ltr", label: "LTR" },
                { value: "rtl", label: "RTL" },
              ]}
              type="single"
              value={dir}
              onChange={(v) => setDir(v as "ltr" | "rtl")}
            />
            <DirectionProvider dir={dir}>
              <DirectionDemoInner />
            </DirectionProvider>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function DockDemo() {
  const [openApps, setOpenApps] = useState<string[]>(["finder", "safari"]);
  const apps = [
    { id: "finder", name: "Finder", icon: <span className="text-[2rem] leading-none">🗂️</span> },
    { id: "calculator", name: "Calculator", icon: <span className="text-[2rem] leading-none">🧮</span> },
    { id: "terminal", name: "Terminal", icon: <span className="text-[2rem] leading-none">💻</span> },
    { id: "mail", name: "Mail", icon: <span className="text-[2rem] leading-none">✉️</span> },
    { id: "notes", name: "Notes", icon: <span className="text-[2rem] leading-none">📝</span> },
    { id: "safari", name: "Safari", icon: <span className="text-[2rem] leading-none">🧭</span> },
    { id: "photos", name: "Photos", icon: <span className="text-[2rem] leading-none">🖼️</span> },
    { id: "music", name: "Music", icon: <span className="text-[2rem] leading-none">🎵</span> },
  ];

  function handleAppClick(id: string) {
    setOpenApps((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  }

  return (
    <Frame label="Mova o mouse sobre os ícones — magnificação por proximidade (cosseno, igual ao macOS)" noPad>
      <div className="flex items-end justify-center p-12">
        <Dock apps={apps} openApps={openApps} onAppClick={handleAppClick} />
      </div>
    </Frame>
  );
}

function MacDockDemo() {
  const apps = [
    { id: "finder", label: "Finder", icon: <span className="text-[2rem] leading-none">🗂️</span> },
    { id: "safari", label: "Safari", icon: <span className="text-[2rem] leading-none">🧭</span> },
    { id: "mail", label: "Mail", icon: <span className="text-[2rem] leading-none">✉️</span> },
    { id: "notes", label: "Notes", icon: <span className="text-[2rem] leading-none">📝</span> },
    { id: "music", label: "Music", icon: <span className="text-[2rem] leading-none">🎵</span> },
  ];
  return (
    <Frame label="Passe o mouse sobre um ícone — magnificação discreta por CSS (sem rastreamento de proximidade)" noPad>
      <div className="flex items-end justify-center p-12">
        <MacDock apps={apps} />
      </div>
    </Frame>
  );
}

function DraggableDemo() {
  const initial = [
    { id: "1", content: <span className="text-body-callout text-foreground">First item</span> },
    { id: "2", content: <span className="text-body-callout text-foreground">Second item</span> },
    { id: "3", content: <span className="text-body-callout text-foreground">Third item</span> },
    { id: "4", content: <span className="text-body-callout text-foreground">Fourth item</span> },
  ];
  const horizontalItems = [
    { id: "a", content: <span className="text-body-callout text-foreground">A</span> },
    { id: "b", content: <span className="text-body-callout text-foreground">B</span> },
    { id: "c", content: <span className="text-body-callout text-foreground">C</span> },
  ];
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Drag to reorder (or focus + arrow keys)">
        <Draggable items={initial} className="w-72" />
      </Frame>
      <Frame label="With handle">
        <Draggable items={initial} handle className="w-72" />
      </Frame>
      <Frame label="Horizontal">
        <Draggable items={horizontalItems} direction="horizontal" />
      </Frame>
    </div>
  );
}

function CommandDemo() {
  const [commandOpen, setCommandOpen] = useState(false);
  const groups = [
    {
      heading: "Navigation",
      items: [
        { id: "home", label: "Go to Home", icon: "🏠", shortcut: "G H", onSelect: () => {} },
        { id: "cn", label: "Open CN", icon: "🎨", shortcut: "G C", onSelect: () => {} },
        { id: "settings", label: "Open Settings", icon: "⚙️", shortcut: "⌘ ,", onSelect: () => {} },
      ],
    },
    {
      heading: "Actions",
      items: [
        { id: "theme", label: "Toggle Theme", icon: "🌙", onSelect: () => {} },
        { id: "copy", label: "Copy URL", icon: "📋", onSelect: () => {} },
      ],
    },
  ];
  return (
    <Frame label="Press ⌘K / Ctrl+K to open (ou clique no botão)">
      <div className="flex flex-col items-center gap-4">
        {/* Command escuta o keybinding globalmente mas não renderiza nenhum trigger
            visível sozinho — sem este botão, o showcase mostrava uma caixa vazia
            pra quem não sabia o atalho. Mesmo padrão do SpotlightSearchDemo abaixo. */}
        <button
          onClick={() => setCommandOpen(true)}
          className="flex items-center gap-3 px-4 py-2 rounded-(--radius-sm) border border-rule bg-raised text-muted hover:text-foreground hover:border-patina text-body-callout transition-colors duration-150 min-w-[220px]"
        >
          <span>⌘</span>
          <span className="flex-1 text-left">Open command palette…</span>
          <kbd className="text-[0.625rem] font-bold bg-graphite px-[5px] py-[2px] rounded-[3px] text-faint">⌘K</kbd>
        </button>
        <Command groups={groups} placeholder="Type a command…" open={commandOpen} onOpenChange={setCommandOpen} />
      </div>
    </Frame>
  );
}

function ContextMenuDemo() {
  const groups = [
    {
      items: [
        { label: "Copy", icon: "📋", onClick: () => {} },
        { label: "Paste", icon: "📄", onClick: () => {} },
        { label: "Cut", icon: "✂️", onClick: () => {} },
      ],
    },
    {
      items: [{ label: "Delete", icon: "🗑️", danger: true, onClick: () => {} }],
    },
  ];
  return (
    <Frame label="Right-click the area below">
      <ContextMenu groups={groups}>
        <div className="w-64 h-24 rounded-(--radius-md) border-2 border-dashed border-rule flex items-center justify-center text-body-callout text-muted select-none cursor-context-menu hover:border-patina hover:text-foreground transition-colors">
          Right-click here
        </div>
      </ContextMenu>
    </Frame>
  );
}

function MacOsContextMenuDemo() {
  const groups = [
    {
      items: [
        { label: "New Folder", icon: "📁", onClick: () => {} },
        { label: "Get Info", icon: "ℹ️", onClick: () => {} },
      ],
    },
    {
      label: "Actions",
      items: [
        { label: "Rename", icon: "✏️", shortcut: "⏎", onClick: () => {} },
        { label: "Move to Trash", icon: "🗑️", danger: true, onClick: () => {} },
      ],
    },
  ];
  return (
    <Frame label="Right-click — skin translúcido estilo macOS" noPad>
      <div className="w-full bg-gradient-to-br from-patina/20 via-violet/10 to-kinpaku/20 p-12">
        <MacOsContextMenu groups={groups}>
          <div className="mx-auto w-64 h-24 rounded-(--radius-md) border-2 border-dashed border-rule/60 flex items-center justify-center body-callout text-muted select-none cursor-context-menu">
            Right-click here
          </div>
        </MacOsContextMenu>
      </div>
    </Frame>
  );
}

function DropdownMenuDemo() {
  const items = [
    {
      type: "group" as const,
      label: "Actions",
      items: [
        { type: "item" as const, value: "edit", label: "Edit", icon: "✏️", shortcut: "⌘E", onClick: () => {} },
        {
          type: "item" as const,
          value: "duplicate",
          label: "Duplicate",
          icon: "📋",
          shortcut: "⌘D",
          onClick: () => {},
        },
      ],
    },
    { type: "separator" as const },
    {
      type: "item" as const,
      value: "delete",
      label: "Delete",
      icon: "🗑️",
      danger: true,
      onClick: () => {},
    },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Click trigger">
        <Frame label="Default (bottom-start)">
          <DropdownMenu items={items}>
            <Button variant="outline">Open menu</Button>
          </DropdownMenu>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Placements">
        <Frame label="bottom-start · bottom-end · top-start · top-end">
          <div className="flex flex-wrap gap-4 justify-center">
            {(["bottom-start", "bottom-end", "top-start", "top-end"] as const).map((placement) => (
              <DropdownMenu key={placement} items={items} placement={placement}>
                <Button variant="outline" size="sm">
                  {placement}
                </Button>
              </DropdownMenu>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Header">
        <Frame label="prop header — conteudo livre antes dos grupos">
          <DropdownMenu
            items={items}
            header={
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-(--radius-pill) bg-patina-soft text-patina-soft-fg flex items-center justify-center text-body-callout font-semibold shrink-0">
                  KK
                </div>
                <div className="min-w-0">
                  <p className="text-body-callout font-semibold text-foreground truncate">Kikito</p>
                  <p className="text-body-caption text-faint truncate">kikito@example.com</p>
                </div>
              </div>
            }
          >
            <Button variant="outline">Conta</Button>
          </DropdownMenu>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function MacOsDropdownDemo() {
  const groups = [
    {
      items: [
        { label: "About This Mac", icon: "🖥️", onClick: () => {} },
        { label: "System Settings…", icon: "⚙️", shortcut: "⌘,", onClick: () => {} },
      ],
    },
    {
      items: [{ label: "Log Out…", icon: "🚪", danger: true, onClick: () => {} }],
    },
  ];
  return (
    <Frame label="Clique — skin translúcido estilo macOS" noPad>
      <div className="w-full bg-gradient-to-br from-patina/20 via-violet/10 to-kinpaku/20 p-12 flex justify-center">
        <MacOsDropdown groups={groups}>
          <Button variant="outline">Menu</Button>
        </MacOsDropdown>
      </div>
    </Frame>
  );
}

function SpotlightSearchDemo() {
  const [open, setOpen] = useState(false);
  const actions = [
    { id: "home", label: "Home", group: "Pages", description: "Back to main page", icon: "🏠", onSelect: () => {} },
    { id: "cn", label: "Kikito CN", group: "Pages", description: "Design system", icon: "🎨", onSelect: () => {} },
    {
      id: "settings",
      label: "Settings",
      group: "Pages",
      description: "Account preferences",
      icon: "⚙️",
      onSelect: () => {},
    },
    { id: "theme", label: "Toggle Theme", group: "Actions", icon: "🌙", onSelect: () => {} },
    { id: "logout", label: "Sign out", group: "Actions", icon: "👋", onSelect: () => setOpen(false) },
  ];
  return (
    <Frame label="Click the button to open the search overlay">
      <div className="flex flex-col items-center gap-4">
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-3 px-4 py-2 rounded-(--radius-sm) border border-rule bg-raised text-muted hover:text-foreground hover:border-patina text-body-callout transition-colors duration-150 min-w-[220px]"
        >
          <span>🔍</span>
          <span className="flex-1 text-left">Search everything…</span>
          <kbd className="text-[0.625rem] font-bold bg-graphite px-[5px] py-[2px] rounded-[3px] text-faint">⌘K</kbd>
        </button>
        <SpotlightSearch actions={actions} isOpen={open} onClose={() => setOpen(false)} placeholder="Search…" />
      </div>
    </Frame>
  );
}

/* ── New component demos ── */

function MultiSelectDemo() {
  const [values, setValues] = useState<string[]>(["react", "typescript"]);
  const options = [
    { value: "react", label: "React" },
    { value: "typescript", label: "TypeScript" },
    { value: "nextjs", label: "Next.js" },
    { value: "tailwind", label: "Tailwind CSS" },
    { value: "prisma", label: "Prisma" },
    { value: "trpc", label: "tRPC" },
  ];
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Multi Select — select multiple values">
        <div className="w-full max-w-md mx-auto flex flex-col gap-4">
          <MultiSelect options={options} value={values} onChange={setValues} placeholder="Select technologies…" />
          <p className="text-body-caption text-faint">Selected: {values.join(", ") || "none"}</p>
        </div>
      </Frame>
      <Frame label="maxSelected — limita a 2 escolhas">
        <div className="w-full max-w-md mx-auto">
          <MultiSelect options={options} defaultValue={["react"]} maxSelected={2} placeholder="Até 2 tecnologias…" />
        </div>
      </Frame>
    </div>
  );
}

function RichSelectDemo() {
  const [value, setValue] = useState("patina");
  const options = [
    { value: "patina", label: "Patina", description: "Primary brand color", icon: "🟢" },
    { value: "kinpaku", label: "Kinpaku", description: "Gold accent", icon: "🟡" },
    { value: "violet", label: "Violet", description: "Purple tertiary", icon: "🟣" },
    { value: "rose", label: "Rose", description: "Warm pink quaternary", icon: "🔴" },
  ];
  const badgedOptions = [
    { value: "free", label: "Free", description: "Sem custo", badge: "0" },
    { value: "pro", label: "Pro", description: "Recursos avançados", badge: "Popular" },
    { value: "enterprise", label: "Enterprise", description: "Indisponível no seu plano", disabled: true },
  ];
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Rich Select — single value with icon and description">
        <div className="w-full max-w-sm mx-auto flex flex-col gap-4">
          <RichSelect options={options} value={value} onChange={setValue} placeholder="Choose a color token…" />
          <p className="text-body-caption text-faint">Selected: {value}</p>
        </div>
      </Frame>
      <Frame label="Com badge e opção desabilitada">
        <div className="w-full max-w-sm mx-auto">
          <RichSelect options={badgedOptions} placeholder="Escolha um plano…" searchable />
        </div>
      </Frame>
    </div>
  );
}

function SurveyFormDemo() {
  const questions = [
    { id: "name", label: "Your name", type: "text" as const, placeholder: "Enter your name", required: true },
    { id: "bio", label: "Short bio", type: "textarea" as const, placeholder: "Tell us about yourself…" },
    {
      id: "role",
      label: "Your role",
      type: "radio" as const,
      options: ["Developer", "Designer", "Product", "Other"],
      // required real: agora bloqueia o submit de verdade (achado recém-corrigido)
      required: true,
    },
    {
      id: "tools",
      label: "Tools you use",
      type: "checkbox" as const,
      options: ["VS Code", "Figma", "Linear", "Notion"],
    },
    { id: "exp", label: "Years of experience", type: "scale" as const, min: 0, max: 10 },
    { id: "rating", label: "Rate this survey", type: "rating" as const, max: 5 },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title='layout="all" (padrão)'>
        <Frame label="Survey Form — multiple question types">
          <div className="w-full max-w-lg mx-auto">
            <SurveyForm
              questions={questions}
              onSubmit={(answers) => console.log("Survey answers:", answers)}
              submitLabel="Submit Survey"
            />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title='layout="single" (Questionnaire)'>
        <Frame label="1 pergunta por vez — progresso + Anterior/Próxima, Pular quando não obrigatória">
          <div className="w-full max-w-lg mx-auto">
            <SurveyForm
              questions={questions}
              layout="single"
              allowSkip
              onSubmit={(answers) => console.log("Survey answers:", answers)}
              submitLabel="Finalizar"
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function DateRangePickerDemo() {
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({ start: null, end: null });
  return (
    <Frame label="Date Range Picker — select start and end dates">
      <div className="w-full flex flex-col items-center gap-4">
        <DateRangePicker value={range} onChange={setRange} />
        <p className="text-body-caption text-faint">
          {range.start && range.end
            ? `${range.start.toLocaleDateString()} → ${range.end.toLocaleDateString()}`
            : "No range selected"}
        </p>
      </div>
    </Frame>
  );
}

function EventCalendarDemo() {
  const today = new Date();
  const y = today.getFullYear();
  const m = today.getMonth();
  const events = [
    { id: "1", title: "Team standup", date: new Date(y, m, 3).toISOString().split("T")[0], intent: "primary" as const },
    {
      id: "2",
      title: "Design review",
      date: new Date(y, m, 7).toISOString().split("T")[0],
      intent: "secondary" as const,
    },
    { id: "3", title: "Release v2", date: new Date(y, m, 12).toISOString().split("T")[0], intent: "success" as const },
    {
      id: "4",
      title: "On-call week",
      date: new Date(y, m, 15).toISOString().split("T")[0],
      intent: "warning" as const,
    },
    { id: "5", title: "All hands", date: new Date(y, m, 20).toISOString().split("T")[0], intent: "info" as const },
    { id: "6", title: "Incident", date: new Date(y, m, 25).toISOString().split("T")[0], intent: "danger" as const },
    { id: "7", title: "1:1s", date: new Date(y, m, 9).toISOString().split("T")[0], intent: "neutral" as const },
  ];
  return (
    <Frame label="Event Calendar — monthly grid with color-coded events">
      <div className="w-full max-w-2xl mx-auto">
        <EventCalendar
          events={events}
          onDayClick={(date) => console.log("day clicked", date)}
          onEventClick={(ev) => console.log("event clicked", ev)}
        />
      </div>
    </Frame>
  );
}

function ImageViewerDemo() {
  const images = [
    { src: "https://picsum.photos/seed/a/800/600", alt: "Abstract landscape", caption: "Landscape A" },
    { src: "https://picsum.photos/seed/b/800/600", alt: "Mountain range", caption: "Mountains B" },
    { src: "https://picsum.photos/seed/c/800/600", alt: "Forest path", caption: "Forest C" },
    { src: "https://picsum.photos/seed/d/800/600", alt: "Ocean sunset", caption: "Ocean D" },
  ];
  return (
    <Frame label="Image Viewer — thumbnail grid with full-screen lightbox">
      <ImageViewer images={images} />
    </Frame>
  );
}

function TableDemo() {
  type Row = { id: number; name: string; role: string; status: string; joined: string };
  const columns = [
    { key: "name" as const, header: "Name", sortable: true },
    {
      key: "role" as const,
      header: "Role",
      sortable: true,
      filter: "select" as const,
      filterOptions: [
        { label: "Developer", value: "Developer" },
        { label: "Designer", value: "Designer" },
      ],
    },
    {
      key: "status" as const,
      header: "Status",
      sortable: true,
      filter: "select" as const,
      filterOptions: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
    },
    { key: "joined" as const, header: "Joined", sortable: true },
  ];
  const rows: Row[] = [
    { id: 1, name: "Alice Chen", role: "Developer", status: "Active", joined: "2023-01-15" },
    { id: 2, name: "Bob Tanaka", role: "Designer", status: "Active", joined: "2023-03-22" },
    { id: 3, name: "Carol Wright", role: "Developer", status: "Inactive", joined: "2022-11-08" },
    { id: 4, name: "Dan Müller", role: "Designer", status: "Active", joined: "2024-02-01" },
    { id: 5, name: "Eva Ferreira", role: "Developer", status: "Active", joined: "2023-07-30" },
    { id: 6, name: "Frank Okafor", role: "Developer", status: "Active", joined: "2022-05-14" },
  ];
  return (
    <Frame label="DataTable — filters, sort, bulk actions, pagination">
      <DataTable<Row>
        columns={columns}
        data={rows}
        getRowId={(r) => String(r.id)}
        defaultPageSize={4}
        selectable
        striped
      />
    </Frame>
  );
}

function TreeTableDemo() {
  type NodeData = { name: string; type: string; size: string };
  const columns = [
    { key: "name", header: "Name", render: (d: NodeData) => d.name },
    { key: "type", header: "Type", render: (d: NodeData) => d.type },
    { key: "size", header: "Size", render: (d: NodeData) => d.size },
  ];
  const rows = [
    {
      id: "1",
      data: { name: "src", type: "folder", size: "—" },
      children: [
        {
          id: "1-1",
          data: { name: "components", type: "folder", size: "—" },
          children: [
            { id: "1-1-1", data: { name: "Button.tsx", type: "file", size: "4.2 KB" } },
            { id: "1-1-2", data: { name: "Input.tsx", type: "file", size: "3.1 KB" } },
          ],
        },
        {
          id: "1-2",
          data: { name: "lib", type: "folder", size: "—" },
          children: [{ id: "1-2-1", data: { name: "utils.ts", type: "file", size: "1.8 KB" } }],
        },
        {
          id: "1-3",
          data: { name: "app", type: "folder", size: "—" },
          children: [
            { id: "1-3-1", data: { name: "page.tsx", type: "file", size: "2.5 KB" } },
            { id: "1-3-2", data: { name: "layout.tsx", type: "file", size: "1.2 KB" } },
          ],
        },
      ],
    },
    {
      id: "2",
      data: { name: "public", type: "folder", size: "—" },
      children: [{ id: "2-1", data: { name: "favicon.ico", type: "file", size: "14 KB" } }],
    },
    { id: "3", data: { name: "package.json", type: "file", size: "1.6 KB" } },
  ];
  return (
    <Frame label="Tree Table — expandable hierarchy with toggle controls">
      <TreeTable<NodeData> columns={columns} rows={rows} />
    </Frame>
  );
}

function TreeViewDemo() {
  const nodes = [
    {
      id: "src",
      label: "src",
      children: [
        {
          id: "components",
          label: "components",
          children: [
            { id: "button", label: "Button.tsx" },
            { id: "input", label: "Input.tsx" },
          ],
        },
        { id: "utils", label: "utils.ts" },
      ],
    },
    {
      id: "public",
      label: "public",
      children: [{ id: "favicon", label: "favicon.ico" }],
    },
    { id: "package", label: "package.json", disabled: true },
  ];
  const [selected, setSelected] = useState("button");
  return (
    <Frame label="Tree View — expand/collapse, selection, keyboard navigation" align="start">
      <div className="w-64">
        <TreeView nodes={nodes} selected={selected} defaultExpanded={["src", "components"]} onSelect={setSelected} />
      </div>
    </Frame>
  );
}

function RecursiveTreeDemo() {
  return (
    <Frame label="Árvore por composição JSX — contentTree livre por nó" align="start">
      <div className="w-64">
        <RecursiveTree contentTree="src">
          <RecursiveTree contentTree="components">
            <RecursiveTree contentTree="Button.tsx" />
            <RecursiveTree contentTree="Input.tsx" />
          </RecursiveTree>
          <RecursiveTree contentTree="utils.ts" />
        </RecursiveTree>
        <RecursiveTree contentTree="public" defaultCollapsed>
          <RecursiveTree contentTree="favicon.ico" />
        </RecursiveTree>
        <RecursiveTree contentTree="package.json" />
      </div>
    </Frame>
  );
}

function ImageCropperDemo() {
  const [cropArea, setCropArea] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  return (
    <Frame label="Image Cropper — drag handles to define crop area">
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4">
        <ImageCropper src="https://picsum.photos/seed/crop/800/500" onCrop={setCropArea} aspect={16 / 9} />
        {cropArea && (
          <p className="text-body-caption text-faint text-center">
            Crop: x={Math.round(cropArea.x)} y={Math.round(cropArea.y)} {Math.round(cropArea.width)}×
            {Math.round(cropArea.height)}
          </p>
        )}
      </div>
    </Frame>
  );
}

function ResizableDemo() {
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Resizable — drag the divider to resize panels (horizontal)">
        <div className="w-full h-[320px]">
          <Resizable direction="horizontal" defaultSize={50} minSize={20} maxSize={80}>
            <div className="h-full bg-raised rounded-(--radius-sm) p-4 flex flex-col gap-2">
              <p className="text-body-caption font-semibold text-muted uppercase tracking-wide">Panel A</p>
              <p className="text-body-callout text-foreground">Drag the divider ↔ (ou foca e usa as setas)</p>
            </div>
            <div className="h-full bg-raised rounded-(--radius-sm) p-4 flex flex-col gap-2">
              <p className="text-body-caption font-semibold text-muted uppercase tracking-wide">Panel B</p>
              <p className="text-body-callout text-foreground">This panel resizes too</p>
            </div>
          </Resizable>
        </div>
      </Frame>
      <Frame label="Resizable — vertical">
        <div className="w-full h-[320px]">
          <Resizable direction="vertical" defaultSize={40} minSize={20} maxSize={80}>
            <div className="h-full bg-raised rounded-(--radius-sm) p-4 flex flex-col gap-2">
              <p className="text-body-caption font-semibold text-muted uppercase tracking-wide">Top</p>
            </div>
            <div className="h-full bg-raised rounded-(--radius-sm) p-4 flex flex-col gap-2">
              <p className="text-body-caption font-semibold text-muted uppercase tracking-wide">Bottom</p>
            </div>
          </Resizable>
        </div>
      </Frame>
    </div>
  );
}

/* ── Batch 2 demos ── */

function BarChartDemo() {
  const data = [
    { label: "Jan", value: 42 },
    { label: "Feb", value: 68 },
    { label: "Mar", value: 55 },
    { label: "Apr", value: 91 },
    { label: "May", value: 73 },
    { label: "Jun", value: 84 },
  ];
  return (
    <div className="flex flex-col gap-6 w-full">
      <Frame label="Bar Chart — animated bars with per-bar colors">
        <div className="w-full flex justify-center py-4">
          <BarChart data={data} height={220} animate />
        </div>
      </Frame>
      <Frame label='Bar Chart — orientation="horizontal" (long category labels)'>
        <div className="w-full flex justify-center py-4">
          <BarChart data={data} orientation="horizontal" width={320} animate />
        </div>
      </Frame>
    </div>
  );
}

function LineChartDemo() {
  const series = [
    { label: "Revenue", data: [30, 52, 45, 70, 60, 88, 75], color: "var(--ks-primary)" },
    { label: "Costs", data: [20, 28, 35, 40, 38, 50, 42], color: "var(--ks-danger)" },
  ];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const stepSeries = [{ label: "Signups", data: [10, 10, 24, 24, 24, 40, 40] }];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Line Chart — multi-series with area fill and legend">
          <LineChart series={series} labels={labels} height={220} />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Reference line">
        <Frame label="prop referenceLine — linha horizontal de meta/media com rotulo">
          <LineChart series={series} labels={labels} height={220} referenceLine={{ value: 60, label: "Meta: 60" }} />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Step interpolation">
        <Frame label='prop step="middle" — degrau nativo do ECharts em vez de reta entre pontos'>
          <LineChart series={stepSeries} labels={labels} height={220} step="middle" showArea={false} />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function DonutChartDemo() {
  const segments = [
    { label: "React", value: 40 },
    { label: "Vue", value: 25 },
    { label: "Angular", value: 20 },
    { label: "Svelte", value: 10 },
    { label: "Other", value: 5 },
  ];
  return (
    <Frame label="Donut Chart — segments with legend and center value">
      <div className="flex justify-center">
        <DonutChart segments={segments} size={180} centerValue="100" centerLabel="responses" showLegend />
      </div>
    </Frame>
  );
}

function PieChartDemo() {
  const segments = [
    { label: "React", value: 40 },
    { label: "Vue", value: 25 },
    { label: "Angular", value: 20 },
    { label: "Svelte", value: 10 },
    { label: "Other", value: 5 },
  ];
  return (
    <Frame label="Pie Chart — filled slices with legend">
      <div className="flex justify-center">
        <PieChart segments={segments} size={180} showLegend />
      </div>
    </Frame>
  );
}

function AreaChartDemo() {
  const data = [
    { label: "Jan", users: 1200, sessions: 3400 },
    { label: "Feb", users: 1800, sessions: 4100 },
    { label: "Mar", users: 1600, sessions: 3800 },
    { label: "Apr", users: 2400, sessions: 5200 },
    { label: "May", users: 2100, sessions: 4800 },
    { label: "Jun", users: 3000, sessions: 6500 },
  ];
  const series = [
    { key: "users", label: "Users" },
    { key: "sessions", label: "Sessions" },
  ];
  const stepData = [
    { label: "Jan", tier: 10 },
    { label: "Feb", tier: 10 },
    { label: "Mar", tier: 25 },
    { label: "Apr", tier: 25 },
    { label: "May", tier: 40 },
    { label: "Jun", tier: 40 },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Area Chart — gradient fills with hover tooltip">
          <AreaChart data={data} series={series} height={240} showTooltip showLegend />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Step interpolation">
        <Frame label='prop step="start" — degrau nativo do ECharts em vez de reta entre pontos'>
          <AreaChart
            data={stepData}
            series={[{ key: "tier", label: "Tier" }]}
            height={240}
            step="start"
            gradient={false}
          />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function FlipCardDemo() {
  return (
    <Frame label="Flip Card — hover to reveal back face">
      <div className="flex flex-wrap gap-6 justify-center">
        <FlipCard
          trigger="hover"
          width={200}
          height={130}
          front={
            <div className="h-full bg-patina flex flex-col items-center justify-center gap-2 text-patina-fg rounded-2xl">
              <span className="text-heading-04">☀️</span>
              <span className="font-semibold text-body-callout">Front</span>
            </div>
          }
          back={
            <div className="h-full bg-raised border border-rule flex flex-col items-center justify-center gap-2 rounded-2xl">
              <span className="text-heading-04">🌙</span>
              <span className="font-semibold text-body-callout text-foreground">Back</span>
            </div>
          }
        />
        <FlipCard
          trigger="click"
          direction="vertical"
          width={200}
          height={130}
          front={
            <div className="h-full bg-kinpaku flex flex-col items-center justify-center gap-2 text-kinpaku-fg rounded-2xl">
              <span className="text-heading-04">🃏</span>
              <span className="font-semibold text-body-callout">Click me</span>
            </div>
          }
          back={
            <div className="h-full bg-canvas border border-rule flex flex-col items-center justify-center gap-2 rounded-2xl">
              <span className="text-heading-04">✨</span>
              <span className="font-semibold text-body-callout text-foreground">Vertical flip</span>
            </div>
          }
        />
      </div>
    </Frame>
  );
}

function GlowCardDemo() {
  return (
    <Frame label="Glow Card — radial glow follows mouse position">
      <div className="flex flex-wrap gap-4 justify-center">
        <GlowCard glowColor="var(--ks-primary)" radius={12} padding={24}>
          <div className="flex flex-col gap-2 text-foreground w-48">
            <span className="text-heading-05">🚀</span>
            <p className="font-semibold text-body-callout">Patina Glow</p>
            <p className="text-body-caption text-muted">Hover to see the effect</p>
          </div>
        </GlowCard>
        <GlowCard glowColor="var(--ks-kinpaku)" glowOpacity={0.2} radius={12} padding={24}>
          <div className="flex flex-col gap-2 text-foreground w-48">
            <span className="text-heading-05">⚡</span>
            <p className="font-semibold text-body-callout">Kinpaku Glow</p>
            <p className="text-body-caption text-muted">Hover to see the effect</p>
          </div>
        </GlowCard>
      </div>
    </Frame>
  );
}

function MarqueeTextDemo() {
  return (
    <Frame label="Marquee Text — infinite scrolling ticker">
      <div className="flex flex-col gap-4 w-full">
        <MarqueeText text="Kikito Design System  ·  " size="lg" speed={20} />
        <MarqueeText text="Components  ·  Patterns  ·  Tokens  ·  " size="md" speed={35} />
        <MarqueeText text="Open Source  ·  " size="sm" speed={15} />
      </div>
    </Frame>
  );
}

function ComparisonTableDemo() {
  const columns = [
    { key: "free", label: "Free" },
    { key: "pro", label: "Pro", highlight: true, badge: "Popular" },
    { key: "team", label: "Team" },
  ];
  const rows = [
    { group: "Features", feature: "Projects", values: { free: "3", pro: "Unlimited", team: "Unlimited" } },
    { group: "Features", feature: "Team members", values: { free: "1", pro: "5", team: "Unlimited" } },
    {
      group: "Features",
      feature: "Storage",
      values: { free: "1 GB", pro: "50 GB", team: "500 GB" },
      tooltip: "Storage counts uploaded files and generated assets combined.",
    },
    { group: "Collaboration", feature: "Sharing", values: { free: false, pro: true, team: true } },
    { group: "Collaboration", feature: "Comments", values: { free: false, pro: true, team: true } },
    { group: "Collaboration", feature: "Roles & permissions", values: { free: false, pro: false, team: true } },
    { group: "Support", feature: "Email support", values: { free: false, pro: true, team: true } },
    { group: "Support", feature: "Priority support", values: { free: false, pro: false, team: true } },
  ];
  return (
    <Frame label="Comparison Table — feature matrix with highlighted column">
      <ComparisonTable columns={columns} rows={rows} />
    </Frame>
  );
}

function KanbanDemo() {
  const initial = [
    {
      id: "backlog",
      title: "Backlog",
      intent: "neutral" as const,
      cards: [
        { id: "b1", title: "Add dark mode", label: "Design", assignee: "Alice" },
        { id: "b2", title: "Refactor auth", label: "Backend", description: "Extract into middleware" },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      intent: "primary" as const,
      cards: [
        {
          id: "i1",
          title: "Kanban component",
          label: "Frontend",
          assignee: "Bob",
          description: "Drag and drop support",
        },
      ],
    },
    {
      id: "review",
      title: "Review",
      intent: "warning" as const,
      cards: [{ id: "r1", title: "CI pipeline fix", label: "DevOps", assignee: "Carol" }],
    },
    {
      id: "done",
      title: "Done",
      intent: "success" as const,
      cards: [
        { id: "d1", title: "Design tokens v2", label: "Design", assignee: "Alice" },
        { id: "d2", title: "Setup monorepo", label: "DevOps" },
      ],
    },
  ];
  return (
    <Frame label="Kanban — drag cards between columns">
      <Kanban columns={initial} />
    </Frame>
  );
}

function JsonViewerDemo() {
  const data = {
    user: {
      id: 42,
      name: "Alice Chen",
      email: "alice@example.com",
      active: true,
      roles: ["admin", "editor"],
      meta: { joined: "2024-01-15", lastSeen: null, preferences: { theme: "dark", lang: "en" } },
    },
    pagination: { page: 1, perPage: 20, total: 142 },
  };
  return (
    <Frame label="JSON Viewer — collapsible tree with syntax highlighting">
      <JsonViewer data={data} defaultExpandDepth={2} name="response" />
    </Frame>
  );
}

function ConfirmButtonDemo() {
  return (
    <Frame label="Confirm Button — double-click or hold to confirm">
      <div className="flex flex-wrap gap-4 justify-center">
        <ConfirmButton mode="doubleclick" intent="danger" onConfirm={() => alert("Deleted!")}>
          Delete account
        </ConfirmButton>
        <ConfirmButton mode="hold" intent="warning" onConfirm={() => alert("Submitted!")} holdDuration={1000}>
          Hold to submit
        </ConfirmButton>
        <ConfirmButton mode="doubleclick" intent="primary" variant="outline" onConfirm={() => {}}>
          Confirm action
        </ConfirmButton>
      </div>
    </Frame>
  );
}

function StopwatchDemo() {
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Stopwatch — start, pause, lap and reset">
        <div className="flex justify-center">
          <Stopwatch showLaps maxLaps={5} />
        </div>
      </Frame>
      {/* Reset volta pro initialTime configurado, não pra 0 absoluto — achado
          real recém-corrigido, sem essa instância nenhuma demo exercitava isso */}
      <Frame label="initialTime={30000} — Reset volta pra 30s, não pra 0">
        <div className="flex justify-center">
          <Stopwatch initialTime={30000} showLaps={false} />
        </div>
      </Frame>
    </div>
  );
}

function ProgressRingDemo() {
  return (
    <Frame label="Progress Ring — circular progress with intent colors">
      <div className="flex flex-wrap gap-6 justify-center">
        <ProgressRing value={75} intent="primary" size={90} label="Usage" />
        <ProgressRing value={42} intent="success" size={90} label="Health" />
        <ProgressRing value={88} intent="warning" size={90} label="Load" />
        <ProgressRing value={20} intent="danger" size={90} label="Disk" />
        <ProgressRing value={60} intent="info" size={90} label="Tasks" />
      </div>
    </Frame>
  );
}

/* ── Batch 3 demos ── */

function ScrollProgressDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <Frame label="Scroll Progress — barra de progresso que acompanha o scroll">
      <div className="relative overflow-hidden rounded-(--radius-md) border border-rule" style={{ height: 260 }}>
        <ScrollProgress
          target={containerRef}
          position="top"
          height={4}
          color="var(--ks-primary)"
          style={{ position: "absolute", zIndex: 10 }}
        />
        <div ref={containerRef} className="h-full overflow-y-auto p-4 flex flex-col gap-2.5">
          <p className="text-body-caption text-faint text-center mb-1">Role para ver a barra preencher</p>
          {Array.from({ length: 14 }).map((_, i) => (
            <div
              key={i}
              className="rounded-(--radius-sm) border border-rule bg-raised px-3 py-2 text-body-callout text-muted"
            >
              Parágrafo {i + 1}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function ImageCompareDemo() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <Frame label="Image Compare — drag or focus + arrow keys">
        <ImageCompare
          before="https://picsum.photos/seed/before/800/400"
          after="https://picsum.photos/seed/after/800/400"
          height={260}
          beforeLabel="Original"
          afterLabel="Processed"
        />
      </Frame>
      <Frame label="Vertical">
        <ImageCompare
          before="https://picsum.photos/seed/vbefore/500/500"
          after="https://picsum.photos/seed/vafter/500/500"
          direction="vertical"
          height={260}
          width={260}
        />
      </Frame>
    </div>
  );
}

function TimePickerDemo() {
  const [val24, setVal24] = useState<{ hours: number; minutes: number }>({ hours: 9, minutes: 30 });
  const [val12, setVal12] = useState<{ hours: number; minutes: number; period?: "AM" | "PM" }>({
    hours: 2,
    minutes: 0,
    period: "PM",
  });
  return (
    <Frame label="Time Picker — dropdown hour/minute selector">
      <div className="flex flex-wrap gap-6 justify-center">
        <div className="flex flex-col gap-2">
          <p className="text-body-caption font-semibold text-muted">24-hour format</p>
          <TimePicker value={val24} onChange={setVal24} format="24" />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-body-caption font-semibold text-muted">12-hour format</p>
          <TimePicker value={val12} onChange={setVal12} format="12" />
        </div>
        <div className="flex flex-col gap-2">
          {/* achado real: uncontrolled + escolher meia-noite (00:00) explicitamente não
              distinguia de "nada selecionado" -> placeholder ficava preso; esta instância
              exercita o fix (touched) */}
          <p className="text-body-caption font-semibold text-muted">Uncontrolled, minuteStep=15</p>
          <TimePicker minuteStep={15} placeholder="Choose a time" />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-body-caption font-semibold text-muted">Disabled</p>
          <TimePicker disabled placeholder="Unavailable" />
        </div>
      </div>
    </Frame>
  );
}

function PriceTableDemo() {
  const plans = [
    { id: "free", name: "Free", price: 0, ctaLabel: "Get started", description: "Perfect for side projects" },
    {
      id: "pro",
      name: "Pro",
      price: 19,
      period: "mo",
      ctaLabel: "Start trial",
      description: "For solo creators",
      highlight: true,
      badge: "Most popular",
    },
    { id: "team", name: "Team", price: 49, period: "mo", ctaLabel: "Start trial", description: "For growing teams" },
  ];
  const features = [
    { label: "Projects", plans: { free: "3", pro: "Unlimited", team: "Unlimited" } },
    { label: "Members", plans: { free: "1", pro: "5", team: "Unlimited" } },
    { label: "Storage", plans: { free: "1 GB", pro: "50 GB", team: "500 GB" } },
    { label: "API access", plans: { free: false, pro: true, team: true } },
    { label: "Priority support", plans: { free: false, pro: false, team: true } },
  ];
  return (
    <Frame label="Price Table — plans with feature matrix and CTA buttons">
      <PriceTable plans={plans} features={features} />
    </Frame>
  );
}

function LogViewerDemo() {
  const entries = [
    { id: 1, level: "info" as const, message: "Server started on port 3000", timestamp: new Date(Date.now() - 5000) },
    {
      id: 2,
      level: "debug" as const,
      message: "Loading config from .env.local",
      timestamp: new Date(Date.now() - 4000),
    },
    {
      id: 3,
      level: "success" as const,
      message: "Database connected successfully",
      timestamp: new Date(Date.now() - 3000),
    },
    {
      id: 4,
      level: "warn" as const,
      message: "Rate limit approaching: 87% used",
      timestamp: new Date(Date.now() - 2000),
      meta: "API",
    },
    {
      id: 5,
      level: "error" as const,
      message: "Failed to fetch /api/users: 503 Service Unavailable",
      timestamp: new Date(Date.now() - 1000),
    },
    { id: 6, level: "info" as const, message: "Retrying request in 5 seconds…", timestamp: new Date() },
    { id: 7, level: "success" as const, message: "Request succeeded on retry", timestamp: new Date() },
  ];
  return (
    <Frame label="Log Viewer — terminal-style log list with filter">
      <LogViewer entries={entries} maxHeight={300} searchable showTimestamps showLevelBadge />
    </Frame>
  );
}

function CodeDiffDemo() {
  const before = `function greet(name) {
  console.log("Hello, " + name)
  return name
}

const user = "World"
greet(user)`;

  const after = `function greet(name: string): string {
  const msg = \`Hello, \${name}!\`
  console.log(msg)
  return msg
}

const user = "Kikito"
greet(user)`;

  return (
    <div className="flex flex-col w-full">
      <ShowcaseSection title="Unified">
        <Frame label="Code Diff — unified diff with LCS algorithm">
          <CodeDiff
            before={before}
            after={after}
            filename="greet.ts"
            language="TypeScript"
            showLineNumbers
            maxHeight={320}
          />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Split view">
        <Frame label="Code Diff — split view">
          <CodeDiff
            before={before}
            after={after}
            filename="greet.ts"
            language="TypeScript"
            showLineNumbers
            splitView
            maxHeight={320}
          />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function CollapsibleDemo() {
  return (
    <div className="w-96 flex flex-col gap-6">
      <Frame label="Single collapsible panel" align="start">
        <Collapsible title="What is Kikito CN?" defaultOpen className="w-full">
          A design-system component library published via <code>npx kikitocn add</code>.
        </Collapsible>
      </Frame>
      <Frame label="Disabled" align="start">
        <Collapsible title="Can't touch this" disabled className="w-full">
          This content is not reachable while disabled.
        </Collapsible>
      </Frame>
    </div>
  );
}

function GradientBorderDemo() {
  return (
    <Frame label="Gradient Border — spinning and static variants">
      <div className="flex flex-wrap gap-6 justify-center">
        <GradientBorder variant="spin" speed={3} borderRadius={12}>
          <div className="px-6 py-4 text-center">
            <p className="font-semibold text-foreground">Spin</p>
            <p className="text-body-caption text-muted">Conic gradient</p>
          </div>
        </GradientBorder>
        <GradientBorder
          variant="pulse"
          colors={["var(--ks-primary)", "var(--ks-kinpaku)", "var(--ks-violet)"]}
          speed={2}
        >
          <div className="px-6 py-4 text-center">
            <p className="font-semibold text-foreground">Pulse</p>
            <p className="text-body-caption text-muted">Token colors</p>
          </div>
        </GradientBorder>
        <GradientBorder variant="static" borderWidth={3}>
          <div className="px-6 py-4 text-center">
            <p className="font-semibold text-foreground">Static</p>
            <p className="text-body-caption text-muted">Linear gradient</p>
          </div>
        </GradientBorder>
      </div>
    </Frame>
  );
}

function GlassCardDemo() {
  return (
    <Frame label="Glass Card — frosted glass with backdrop blur">
      <div
        className="relative rounded-(--radius-lg) overflow-hidden flex items-center justify-center gap-4 p-8"
        style={{ background: "linear-gradient(135deg, var(--ks-primary), var(--ks-kinpaku), var(--ks-violet))" }}
      >
        <GlassCard className="px-6 py-5">
          <p className="font-semibold text-white text-body-callout">blur: 12px</p>
          <p className="text-white/70 text-body-caption">opacity: 0.1</p>
        </GlassCard>
        <GlassCard blur={24} opacity={0.2} className="px-6 py-5">
          <p className="font-semibold text-white text-body-callout">blur: 24px</p>
          <p className="text-white/70 text-body-caption">opacity: 0.2</p>
        </GlassCard>
      </div>
    </Frame>
  );
}

/** Screenshot fake (SVG inline) só pra preencher a "tela" do mockup na demo — nenhuma imagem externa. */
const MACBOOK_DEMO_SCREEN_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
  <rect width="1200" height="750" fill="#0a0a0a"/>
  <rect width="220" height="750" fill="#141414"/>
  <rect x="24" y="28" width="120" height="18" rx="4" fill="#f5c518"/>
  <rect x="24" y="80" width="172" height="14" rx="3" fill="#2a2a2a"/>
  <rect x="24" y="106" width="140" height="14" rx="3" fill="#2a2a2a"/>
  <rect x="24" y="132" width="160" height="14" rx="3" fill="#2a2a2a"/>
  <rect x="260" y="36" width="300" height="24" rx="6" fill="#f2f2f2"/>
  <rect x="260" y="96" width="280" height="160" rx="12" fill="#181818" stroke="#2a2a2a"/>
  <rect x="560" y="96" width="280" height="160" rx="12" fill="#181818" stroke="#2a2a2a"/>
  <rect x="860" y="96" width="280" height="160" rx="12" fill="#181818" stroke="#2a2a2a"/>
  <rect x="260" y="280" width="880" height="380" rx="12" fill="#181818" stroke="#2a2a2a"/>
  <rect x="292" y="312" width="200" height="16" rx="4" fill="#f5c518"/>
  <rect x="292" y="344" width="700" height="12" rx="3" fill="#2a2a2a"/>
  <rect x="292" y="368" width="620" height="12" rx="3" fill="#2a2a2a"/>
</svg>`.trim();
const MACBOOK_DEMO_SCREEN = `data:image/svg+xml,${encodeURIComponent(MACBOOK_DEMO_SCREEN_SVG)}`;

function MacbookScrollDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Notebook que abre com o scroll">
        <Frame label="role a página pra ver a tampa abrir e a tela escalar">
          <div className="w-full overflow-hidden">
            <MacbookScroll src={MACBOOK_DEMO_SCREEN} title="Construído com Kikito CN." badge="kikito.tv" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function BackgroundBoxesDemo() {
  return (
    <Frame label="Grade isométrica que acende cor de marca no hover" noPad>
      <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-canvas">
        <BackgroundBoxes />
      </div>
    </Frame>
  );
}

function BackgroundBeamsDemo() {
  return (
    <Frame label="Feixes de luz fluindo sobre uma malha sutil" noPad>
      <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-canvas">
        <BackgroundBeams />
      </div>
    </Frame>
  );
}

function AuroraBackgroundDemo() {
  return (
    <Frame label="Faixas de gradiente animadas lembrando aurora boreal" noPad>
      <AuroraBackground className="h-64 rounded-(--radius-lg)">
        <p className="relative z-10 text-body-title font-semibold text-foreground">Construído com Kikito CN</p>
      </AuroraBackground>
    </Frame>
  );
}

function VortexDemo() {
  return (
    <Frame label="Vórtice de partículas guiadas por ruído simplex" noPad>
      <div className="h-64 w-full overflow-hidden rounded-(--radius-lg)">
        <Vortex particleCount={300} className="flex items-center justify-center">
          <p className="text-body-title font-semibold text-white">Kikito CN</p>
        </Vortex>
      </div>
    </Frame>
  );
}

function WavyBackgroundDemo() {
  return (
    <Frame label="Wavy Background — ondas em canvas guiadas por ruído simplex" noPad>
      <WavyBackground containerClassName="h-64 w-full rounded-(--radius-lg)" waveOpacity={0.4}>
        <p className="text-body-title font-semibold text-foreground">Kikito CN</p>
      </WavyBackground>
    </Frame>
  );
}

function LampContainerDemo() {
  return (
    <Frame label="Lamp — glow de lâmpada atrás do heading" noPad>
      <div className="h-[34rem] w-full overflow-hidden rounded-(--radius-md)">
        <LampContainer className="min-h-[34rem]">
          <p className="bg-gradient-to-br from-[oklch(85%_0.02_260)] to-[oklch(60%_0.02_260)] bg-clip-text text-center text-heading-03 font-medium text-transparent">
            Construído do jeito certo
          </p>
        </LampContainer>
      </div>
    </Frame>
  );
}

function SpotlightNewDemo() {
  return (
    <Frame label="Spotlight New — holofote duplo animado" noPad>
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-(--radius-lg) bg-graphite">
        <SpotlightNew />
        <p className="relative z-10 text-body-title font-semibold text-white">Kikito CN</p>
      </div>
    </Frame>
  );
}

function HeroHighlightDemo() {
  return (
    <Frame label="Hero Highlight — pontos acendem sob o cursor" noPad>
      <HeroHighlight containerClassName="min-h-64 rounded-(--radius-lg)">
        <p className="max-w-xl text-center text-heading-05 font-bold text-foreground">
          Construa interfaces com <Highlight>componentes prontos</Highlight> e tokens consistentes.
        </p>
      </HeroHighlight>
    </Frame>
  );
}

function MaskContainerDemo() {
  return (
    <Frame label="SVG Mask Effect — passe o mouse pra revelar o texto de baixo" noPad>
      <div className="h-64 w-full overflow-hidden rounded-(--radius-lg)">
        <MaskContainer
          revealText={
            <p className="mx-auto max-w-2xl text-center">O design system do Kikito, componível e reativo ao tema.</p>
          }
        >
          Passe o mouse aqui
        </MaskContainer>
      </div>
    </Frame>
  );
}

function GoogleGeminiEffectDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p0 = useTransform(scrollYProgress, [0, 0.8], [0, 1.2]);
  const p1 = useTransform(scrollYProgress, [0, 0.8], [0, 1.2]);
  const p2 = useTransform(scrollYProgress, [0, 0.8], [0, 1.2]);
  const p3 = useTransform(scrollYProgress, [0, 0.8], [0, 1.2]);
  const p4 = useTransform(scrollYProgress, [0, 0.8], [0, 1.2]);
  return (
    <Frame label="Google Gemini Effect — as trilhas se desenham conforme rola" noPad>
      <div ref={ref} className="relative h-[24rem] w-full overflow-y-auto rounded-(--radius-lg) bg-graphite">
        <div className="h-[60rem]">
          <GoogleGeminiEffect pathLengths={[p0, p1, p2, p3, p4]} />
        </div>
      </div>
    </Frame>
  );
}

function GlowingEffectDemo() {
  return (
    <Frame label="Glowing Effect — a borda gira apontando pro cursor">
      <div className="relative h-40 w-72 rounded-(--radius-lg) border border-rule bg-raised p-6">
        <GlowingEffect spread={40} glow proximity={64} />
        <p className="relative text-body-title font-bold text-foreground">Kikito CN</p>
        <p className="relative mt-1 text-body-callout text-muted">Mova o mouse por perto do card.</p>
      </div>
    </Frame>
  );
}

function BackgroundGradientAnimationDemo() {
  return (
    <Frame label="5 blobs radiais animados, o 6º segue o cursor" noPad>
      <div className="h-64 w-full overflow-hidden rounded-(--radius-lg)">
        <BackgroundGradientAnimation>
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center text-body-title font-semibold text-white">
            Kikito CN
          </div>
        </BackgroundGradientAnimation>
      </div>
    </Frame>
  );
}

function BackgroundLinesDemo() {
  return (
    <Frame label="21 traços curvos animados atrás do conteúdo" noPad>
      <BackgroundLines className="h-64 items-center justify-center rounded-(--radius-lg)">
        <p className="relative z-10 text-body-title font-semibold text-foreground">Kikito CN</p>
      </BackgroundLines>
    </Frame>
  );
}

function BackgroundBeamsWithCollisionDemo() {
  return (
    <Frame label="Feixes caindo que colidem e explodem em partículas" noPad>
      <BackgroundBeamsWithCollision className="h-64 rounded-(--radius-lg)">
        <p className="relative z-10 text-center text-body-title font-semibold text-foreground">
          Construído com Kikito CN
        </p>
      </BackgroundBeamsWithCollision>
    </Frame>
  );
}

function BackgroundRippleEffectDemo() {
  return (
    <Frame label="Clique numa célula pra ver a ondulação se propagar" noPad>
      <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-canvas">
        <BackgroundRippleEffect rows={6} cols={16} cellSize={40} />
      </div>
    </Frame>
  );
}

function NoiseBackgroundDemo() {
  return (
    <Frame label="Gradientes flutuando sob uma textura de ruído">
      <NoiseBackground className="w-full max-w-sm">
        <p className="text-body-title font-semibold text-white">Kikito CN</p>
        <p className="text-body-callout text-white/70">card com ruído + gradiente</p>
      </NoiseBackground>
    </Frame>
  );
}

function AnimatedNoiseDemo() {
  return (
    <Frame label="Animated Noise — ruído que se desloca em steps sobre qualquer fundo" noPad>
      <div className="relative h-40 w-full overflow-hidden rounded-(--radius-lg) bg-graphite">
        <AnimatedNoise opacity={0.25} />
      </div>
    </Frame>
  );
}

function DottedGlowBackgroundDemo() {
  return (
    <Frame label="Pontos que brilham e apagam organicamente" noPad>
      <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-canvas">
        <DottedGlowBackground />
      </div>
    </Frame>
  );
}

function GlowingStarsCardDemo() {
  return (
    <Frame label="Card sempre-escuro — passe o mouse pra acender todas as estrelas">
      <GlowingStarsCard>
        <GlowingStarsTitle>Kikito CN</GlowingStarsTitle>
        <GlowingStarsDescription>Estrelas piscando sozinhas, todas juntas no hover.</GlowingStarsDescription>
      </GlowingStarsCard>
    </Frame>
  );
}

function LightBeamDemo() {
  return (
    <Frame label="Feixe de luz decorativo com fade — pra backdrop de hero" noPad>
      <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-canvas">
        <LightBeam />
      </div>
    </Frame>
  );
}

function WebcamPixelGridDemo() {
  return (
    <Frame label="Webcam em grid de pixels 3D — pede permissão de câmera ao montar" noPad>
      <div className="h-80 w-full overflow-hidden rounded-(--radius-lg) bg-graphite">
        <WebcamPixelGrid gridCols={48} gridRows={36} />
      </div>
    </Frame>
  );
}

function ImagesBadgeDemo() {
  const images = ["https://i.pravatar.cc/80?img=1", "https://i.pravatar.cc/80?img=2", "https://i.pravatar.cc/80?img=3"];
  return (
    <Frame label="Selo com pasta de avatares — passe o mouse pra abrir">
      <ImagesBadge images={images} text="+230 pessoas usando agora" />
    </Frame>
  );
}

function StarsBackgroundDemo() {
  return (
    <Frame label="Campo de estrelas cintilantes em canvas" noPad>
      <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-graphite-2">
        <StarsBackground />
      </div>
    </Frame>
  );
}

function SparklesDemo() {
  return (
    <Frame label="Sparkles — campo de partículas do tsparticles (clique adiciona mais)" noPad>
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-(--radius-lg) bg-graphite-2">
        <SparklesCore
          background="transparent"
          minSize={0.4}
          maxSize={1.2}
          particleDensity={800}
          className="absolute inset-0 h-full w-full"
        />
        <p className="relative z-10 text-heading-04 font-bold text-foreground">Kikito CN</p>
      </div>
    </Frame>
  );
}

function CanvasRevealEffectDemo() {
  return (
    <Frame label="Canvas Reveal Effect — grade de dots revelada por shader GLSL" noPad>
      <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-graphite-2">
        <CanvasRevealEffect
          animationSpeed={3}
          colors={[
            [34, 197, 94],
            [16, 185, 129],
          ]}
          dotSize={3}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <p className="text-heading-04 font-bold text-foreground">Kikito CN</p>
        </div>
      </div>
    </Frame>
  );
}

function Globe3DDemo() {
  return (
    <Frame label="3D Globe — Terra com textura, marcadores-foto e auto-rotate" noPad>
      <div className="mx-auto max-w-2xl p-(--spacing-lg)">
        <Globe3D
          config={{ showAtmosphere: true, autoRotateSpeed: 0.5 }}
          markers={[
            { lat: -23.55, lng: -46.63, label: "São Paulo", src: "https://i.pravatar.cc/64?img=12" },
            { lat: 40.71, lng: -74.0, label: "Nova York", src: "https://i.pravatar.cc/64?img=24" },
            { lat: 51.51, lng: -0.13, label: "Londres", src: "https://i.pravatar.cc/64?img=36" },
            { lat: 35.68, lng: 139.69, label: "Tóquio", src: "https://i.pravatar.cc/64?img=48" },
          ]}
        />
      </div>
    </Frame>
  );
}

function ShootingStarsDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Uma estrela por vez (default)">
        <Frame label="Meteoro cruzando a tela em intervalos aleatórios (container-relative)" noPad>
          <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-graphite-2">
            <StarsBackground />
            <ShootingStars />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title='count > 1 — "chuva de meteoros" (absorve o componente meteors da Aceternity UI)'>
        <Frame label="count={15} — várias estrelas simultâneas" noPad>
          <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-graphite-2">
            <StarsBackground />
            <ShootingStars count={15} minDelay={200} maxDelay={800} />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function MovingBandsDemo() {
  return (
    <Frame label="Moving Bands — faixas diagonais em deslocamento contínuo" noPad>
      <div className="relative h-64 w-full overflow-hidden rounded-(--radius-lg) bg-graphite-2">
        <MovingBands />
      </div>
    </Frame>
  );
}

function KeyboardDemo() {
  return (
    <Frame label="Teclado virtual — clique ou digite no teclado físico" align="start" noPad>
      <div className="w-full overflow-x-auto p-(--spacing-lg)">
        <Keyboard />
      </div>
    </Frame>
  );
}

function TerminalTypewriterDemo() {
  return (
    <Frame label="Terminal digitando comandos reais — entra em cena ao aparecer na viewport">
      <div className="w-full max-w-2xl">
        <TerminalTypewriter
          commands={["npx kikitocn add button", "npm run build"]}
          outputs={{
            0: ["✓ button.tsx instalado em src/components/ui/cn/button"],
            1: ["✓ Build concluído em 4.2s"],
          }}
        />
      </div>
    </Frame>
  );
}

function CardHoverEffectDemo() {
  const items = [
    { title: "Componentes", description: "Mais de 250 blocos prontos pro Kikito CN.", link: "#componentes" },
    { title: "Tokens", description: "Cor, tipografia, radius, spacing, motion e bordas.", link: "#tokens" },
    { title: "Showcase", description: "Cada componente com demo ao vivo e props documentadas.", link: "#showcase" },
  ];
  return (
    <Frame label="Grid de links com destaque que morfa entre os cards no hover">
      <CardHoverEffect items={items} />
    </Frame>
  );
}

function HoverEffectCardDemo() {
  return (
    <Frame label="Tilt 3D 100% CSS, segue a posição do mouse dentro do card">
      <HoverEffectCard containerClassName="w-64 h-40" className="rounded-(--radius-lg) bg-raised border border-rule">
        <div className="flex h-full w-full flex-col items-center justify-center gap-1">
          <span className="text-heading-05">🃏</span>
          <p className="text-body-callout font-semibold text-foreground">Move o mouse</p>
        </div>
      </HoverEffectCard>
    </Frame>
  );
}

function FocusCardsDemo() {
  const cards = [
    { title: "Praia", src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600" },
    { title: "Montanha", src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600" },
    { title: "Floresta", src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600" },
    { title: "Deserto", src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600" },
  ];
  return (
    <Frame label="Grid de imagens que escurece as demais no hover">
      <FocusCards cards={cards} />
    </Frame>
  );
}

function MultiStepLoaderDemo() {
  const [loading, setLoading] = useState(false);
  const loadingStates = [
    { text: "Validando dados" },
    { text: "Enviando pro servidor" },
    { text: "Processando pagamento" },
    { text: "Confirmado!" },
  ];
  return (
    <Frame label="Overlay de tela cheia com etapas sequenciais">
      <div className="flex flex-col items-center gap-(--spacing-lg)">
        <Button onClick={() => setLoading(true)} intent="primary">
          Simular carregamento
        </Button>
        <MultiStepLoader loadingStates={loadingStates} loading={loading} duration={1200} loop={false} />
        {loading && (
          <Button onClick={() => setLoading(false)} variant="ghost" intent="neutral" size="sm">
            Fechar
          </Button>
        )}
      </div>
    </Frame>
  );
}

function AnimatedTooltipDemo() {
  const items = [
    { id: 1, name: "Kiko", designation: "Design", image: "https://i.pravatar.cc/150?img=11" },
    { id: 2, name: "Marcos", designation: "Engenharia", image: "https://i.pravatar.cc/150?img=12" },
    { id: 3, name: "Ana", designation: "Produto", image: "https://i.pravatar.cc/150?img=13" },
    { id: 4, name: "Léo", designation: "QA", image: "https://i.pravatar.cc/150?img=14" },
  ];
  return (
    <Frame label="Cluster de avatares — passe o mouse pra ver o tooltip com spring physics">
      <div className="flex items-center justify-center">
        <AnimatedTooltip items={items} />
      </div>
    </Frame>
  );
}

function LinkPreviewDemo() {
  return (
    <Frame label="Link inline com preview de screenshot ao passar o mouse (api.microlink.io)">
      <p className="text-body-paragraph text-foreground">
        Confira o <LinkPreview url="https://ui.aceternity.com">Aceternity UI</LinkPreview>, biblioteca de origem desta
        leva de componentes.
      </p>
    </Frame>
  );
}

function FollowingPointerDemo() {
  return (
    <Frame label="Esconde o cursor real e desenha um ponteiro customizado com bolha de nome" noPad>
      <FollowingPointer title="Kikito">
        <div className="flex h-56 w-full items-center justify-center rounded-(--radius-lg) bg-graphite">
          <p className="text-body-callout text-muted">Mova o mouse por aqui</p>
        </div>
      </FollowingPointer>
    </Frame>
  );
}

const DEMO_IMG = (fill: string, w = 400, h = 300) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'%3E%3Crect width='${w}' height='${h}' fill='%23${fill}'/%3E%3C/svg%3E`;

function FollowCursorDemo() {
  return (
    <Frame label="Follow Cursor — anel simples seguindo o mouse" noPad>
      <FollowCursor hideCursor>
        <div className="flex h-40 w-full items-center justify-center rounded-(--radius-lg) bg-graphite">
          <p className="text-body-callout text-muted">Mova o mouse por aqui</p>
        </div>
      </FollowCursor>
    </Frame>
  );
}

function DynamicCardsDemo() {
  return (
    <Frame label="Dynamic Cards — gradiente ou spotlight seguindo o cursor" noPad>
      <div className="flex flex-wrap gap-4 p-4">
        <DynamicCards variant="gradient" title="Gradient" description="Mancha de cor sob máscara circular" />
        <DynamicCards variant="spotlight" title="Spotlight" description="Anel de luz na borda" />
      </div>
    </Frame>
  );
}

function BorderTrailDemo() {
  return (
    <Frame label="Border Trail — cometa de luz correndo pela borda">
      <div className="relative h-32 w-56 rounded-(--radius-lg) border border-rule bg-raised">
        <BorderTrail size={80} className="bg-patina blur-[2px]" />
      </div>
    </Frame>
  );
}

function BottomBlurOutDemo() {
  return (
    <Frame label="Bottom Blur Out — scrim de blur progressivo na base do container" noPad>
      <div className="relative h-48 w-full overflow-hidden rounded-(--radius-lg) bg-raised p-4">
        <div className="flex flex-col gap-2 text-body-callout text-muted">
          {Array.from({ length: 10 }).map((_, i) => (
            <p key={`bbo-line-${i}`}>Linha de conteúdo {i + 1}</p>
          ))}
        </div>
        <BottomBlurOut height="50%" />
      </div>
    </Frame>
  );
}

function TrailingImagesDemo() {
  const images = [DEMO_IMG("6b8f71"), DEMO_IMG("7c6bf2"), DEMO_IMG("f27c8f"), DEMO_IMG("f2b46b")];
  return (
    <Frame label="Trailing Images — imagens seguem o cursor em rastro" noPad>
      <TrailingImages images={images} className="h-56 w-full rounded-(--radius-lg) bg-graphite" />
    </Frame>
  );
}

function WavyLineDemo() {
  return (
    <Frame label="Wavy Line — passe o mouse sobre a faixa da linha">
      <div className="w-full px-8 py-16">
        <WavyLine />
      </div>
    </Frame>
  );
}

function LensDemo() {
  return (
    <Frame label="Lens — passe o mouse pra ampliar" noPad>
      <div className="w-72">
        <Lens>
          <div className="flex aspect-video items-center justify-center rounded-(--radius-md) bg-gradient-to-br from-patina to-violet">
            <span className="text-heading-04 font-extrabold text-white">Kikito CN</span>
          </div>
        </Lens>
      </div>
    </Frame>
  );
}

function StickyScrollDemo() {
  const content = [
    {
      title: "Design tokens",
      description: "Cores, tipografia, espaçamento e motion — uma fonte de verdade.",
      content: (
        <div className="flex h-full items-center justify-center text-heading-05 font-bold text-white">Tokens</div>
      ),
    },
    {
      title: "200+ componentes",
      description: "Instale via npx kikitocn add e comece a produzir.",
      content: <div className="flex h-full items-center justify-center text-heading-05 font-bold text-white">CLI</div>,
    },
    {
      title: "Dark & light",
      description: "Todo componente reativo ao tema, sem esforço.",
      content: (
        <div className="flex h-full items-center justify-center text-heading-05 font-bold text-white">Temas</div>
      ),
    },
  ];
  return (
    <Frame label="Sticky Scroll Reveal — role a coluna e o painel troca" noPad>
      <div className="w-full">
        <StickyScroll content={content} />
      </div>
    </Frame>
  );
}

function ParallaxScrollDemo() {
  const imgs = ["234E52", "4C1D95", "831843", "7C2D12", "1E3A8A", "064E3B", "701A75", "9A3412", "155E75"].map((c) =>
    DEMO_IMG(c, 400, 400)
  );
  return (
    <Frame label="Parallax Scroll — as colunas rolam em ritmos diferentes" noPad>
      <div className="w-full">
        <ParallaxScroll images={imgs} className="h-96" />
      </div>
    </Frame>
  );
}

function HeroParallaxDemo() {
  const products = Array.from({ length: 15 }, (_, i) => ({
    title: `Produto ${i + 1}`,
    link: "#",
    thumbnail: DEMO_IMG(["234E52", "4C1D95", "831843", "7C2D12", "1E3A8A"][i % 5], 600, 600),
  }));
  return (
    <Frame label="Hero Parallax — role a página; os cards deslizam" noPad>
      <div className="h-[28rem] w-full overflow-y-auto rounded-(--radius-lg) border border-rule bg-base">
        <HeroParallax products={products} />
      </div>
    </Frame>
  );
}

const ANIMATED_TESTIMONIALS = [
  {
    quote: "Os tokens deixam tudo consistente sem esforço nenhum.",
    name: "Ana Prado",
    designation: "Design Lead",
    src: DEMO_IMG("234E52", 500, 500),
  },
  {
    quote: "Instalei via CLI e em minutos já estava produzindo telas.",
    name: "Bruno Dias",
    designation: "Frontend",
    src: DEMO_IMG("4C1D95", 500, 500),
  },
  {
    quote: "Dark e light saem de graça em todo componente.",
    name: "Carla Reis",
    designation: "Product",
    src: DEMO_IMG("831843", 500, 500),
  },
];

function AnimatedTestimonialsDemo() {
  const testimonials = ANIMATED_TESTIMONIALS;
  return (
    <Frame label="Animated Testimonials — pilha de fotos + texto blur-in" noPad>
      <AnimatedTestimonials testimonials={testimonials} autoplay />
    </Frame>
  );
}

function TooltipCardDemo() {
  return (
    <Frame label="Tooltip Card — segue o cursor sem sair da tela">
      <TooltipCard content={<p>Este tooltip acompanha o mouse e nunca escapa da viewport.</p>}>
        <span className="rounded-(--radius-md) border border-rule bg-raised px-4 py-2 text-body-callout text-foreground">
          Passe o mouse
        </span>
      </TooltipCard>
    </Frame>
  );
}

function GooeyInputDemo() {
  return (
    <Frame label="Gooey Input — clique pra expandir; o ícone se funde ao campo">
      <GooeyInput placeholder="Buscar componente…" />
    </Frame>
  );
}

function PlaceholdersAndVanishInputDemo() {
  return (
    <Frame label="Placeholders And Vanish Input — digite e aperte Enter; o texto se dissolve">
      <PlaceholdersAndVanishInput
        placeholders={[
          "Qual componente você procura?",
          "Tente 'timeline', 'chart', 'dialog'…",
          "Aperte Enter pra ver o texto sumir",
          "Instale via npx kikitocn add",
        ]}
      />
    </Frame>
  );
}

function ResizableNavbarDemo() {
  const [open, setOpen] = useState(false);
  const items = [
    { name: "Recursos", link: "#recursos" },
    { name: "Preços", link: "#precos" },
    { name: "Docs", link: "#docs" },
  ];
  return (
    <Frame label="Resizable Navbar — role dentro do quadro; a barra encolhe ao passar de 100px" noPad>
      <div className="h-[26rem] w-full overflow-y-auto rounded-(--radius-md) bg-canvas">
        <ResizableNavbar>
          <ResizableNavBody>
            <ResizableNavbarLogo />
            <ResizableNavItems items={items} />
            <ResizableNavbarButton variant="gradient">Começar</ResizableNavbarButton>
          </ResizableNavBody>
          <ResizableMobileNav>
            <ResizableMobileNavHeader>
              <ResizableNavbarLogo />
              <ResizableMobileNavToggle isOpen={open} onClick={() => setOpen((v) => !v)} />
            </ResizableMobileNavHeader>
            <ResizableMobileNavMenu isOpen={open} onClose={() => setOpen(false)}>
              {items.map((it) => (
                <a key={it.link} href={it.link} className="text-body-callout text-muted">
                  {it.name}
                </a>
              ))}
              <ResizableNavbarButton variant="gradient" className="w-full">
                Começar
              </ResizableNavbarButton>
            </ResizableMobileNavMenu>
          </ResizableMobileNav>
        </ResizableNavbar>
        <div className="space-y-4 px-6 pt-32 pb-10">
          <p className="text-heading-05 font-bold text-foreground">Role para ver a barra encolher</p>
          {Array.from({ length: 12 }).map((_, i) => (
            <p key={i} className="text-body-paragraph text-muted">
              Parágrafo {i + 1} — conteúdo de exemplo para gerar altura de scroll suficiente e disparar a transição de
              resize da navbar ao passar dos 100px.
            </p>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function DirectionAwareHoverDemo() {
  return (
    <Frame label="Direction Aware Hover — o rótulo entra pela borda de onde o mouse veio" noPad>
      <DirectionAwareHover imageUrl={DEMO_IMG("234E52", 600, 600)} imageAlt="Bloco verde" className="h-60 w-60">
        <p className="text-body-title font-bold">Kikito CN</p>
        <p className="text-body-caption text-white/80">Design system componível</p>
      </DirectionAwareHover>
    </Frame>
  );
}

function InfiniteMovingCardsDemo() {
  const items = [
    { quote: "Os tokens deixam tudo consistente sem esforço.", name: "Ana", title: "Design Lead" },
    { quote: "Instalei via CLI e já estava produzindo.", name: "Bruno", title: "Frontend" },
    { quote: "Dark e light saem de graça em todo componente.", name: "Carla", title: "PM" },
  ];
  return (
    <Frame label="Infinite Moving Cards — cards de depoimento em loop" noPad>
      <div className="w-full py-4">
        <InfiniteMovingCards items={items} speed="slow" />
      </div>
    </Frame>
  );
}

function StickyBannerDemo() {
  return (
    <Frame label="Sticky Banner — gruda no topo enquanto rola" noPad>
      <div className="h-64 w-full overflow-y-auto rounded-(--radius-lg) border border-rule bg-base">
        <StickyBanner className="bg-patina text-patina-fg">
          <p className="text-body-callout font-medium">Novidade: 200+ componentes no Kikito CN 🎉</p>
        </StickyBanner>
        <div className="h-[40rem] p-6 text-body-callout text-muted">
          Role — a faixa gruda no topo. Com `hideOnScroll` ela some ao rolar a página.
        </div>
      </div>
    </Frame>
  );
}

function ContainerScrollDemo() {
  return (
    <Frame label="Container Scroll — o monitor se endireita conforme rola" noPad>
      <div className="h-[26rem] w-full overflow-y-auto rounded-(--radius-lg) border border-rule bg-base">
        <ContainerScroll
          titleComponent={<p className="pb-6 text-heading-04 font-bold text-foreground">Role aqui dentro</p>}
        >
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-patina to-violet">
            <span className="text-heading-03 font-extrabold text-white">Kikito CN</span>
          </div>
        </ContainerScroll>
      </div>
    </Frame>
  );
}

function ThreeDMarqueeDemo() {
  const imgs = ["234E52", "4C1D95", "831843", "7C2D12", "1E3A8A", "064E3B", "701A75", "9A3412"].flatMap((c) => [
    DEMO_IMG(c, 970, 700),
    DEMO_IMG(c, 970, 700),
  ]);
  return (
    <Frame label="3D Marquee — grade de imagens em perspectiva isométrica" noPad>
      <div className="w-full">
        <ThreeDMarquee images={imgs} className="h-80" />
      </div>
    </Frame>
  );
}

function ImagesSliderDemo() {
  return (
    <Frame label="Images Slider — troca automática + setas do teclado" noPad>
      <div className="h-72 w-full overflow-hidden rounded-(--radius-lg)">
        <ImagesSlider
          images={[DEMO_IMG("234E52", 1200, 700), DEMO_IMG("4C1D95", 1200, 700), DEMO_IMG("831843", 1200, 700)]}
        >
          <p className="z-50 text-center text-heading-04 font-extrabold text-white">Kikito CN</p>
        </ImagesSlider>
      </div>
    </Frame>
  );
}

function PointerHighlightDemo() {
  return (
    <Frame label="Retângulo animado + ícone de ponteiro contornando o texto">
      {/* div, não <p> -- PointerHighlight renderiza um <div> internamente (posicionamento
          relative/absolute do retângulo animado), que não pode ficar dentro de <p> (erro de hidratação) */}
      <div className="text-body-title text-foreground">
        Construa interfaces com{" "}
        <PointerHighlight>
          <span className="px-1">componentes prontos</span>
        </PointerHighlight>
        .
      </div>
    </Frame>
  );
}

function ExpandableCardListDemo() {
  const items = [
    {
      title: "Design System",
      description: "Kikito CN",
      src: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600",
      ctaText: "Ver",
      ctaLink: "#",
      content: "Mais de 250 componentes, todos com tokens semânticos próprios (patina/kinpaku) e 9 gates de auditoria.",
    },
    {
      title: "Aceternity UI",
      description: "Biblioteca de origem",
      src: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=600",
      ctaText: "Ver",
      ctaLink: "#",
      content: "Componentes visuais avançados adaptados pro vocabulário do design system nesta leva.",
    },
  ];
  return (
    <Frame label="Clique num item pra ver o morph pra card em tela cheia">
      <ExpandableCardList items={items} />
    </Frame>
  );
}

function MagneticButtonDemo() {
  return (
    <Frame label="Magnetic Button — button follows cursor within radius">
      <div className="flex flex-wrap gap-6 justify-center">
        <MagneticButton strength={0.4} radius={80}>
          Hover me
        </MagneticButton>
        <MagneticButton strength={0.7} radius={120}>
          Strong pull
        </MagneticButton>
        <MagneticButton strength={0.2} radius={60}>
          Gentle
        </MagneticButton>
      </div>
    </Frame>
  );
}

function ShortcutKeyDemo() {
  return (
    <Frame label="Shortcut Key — keyboard shortcut display">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <ShortcutKey keys={["cmd", "k"]} />
          <span className="text-body-callout text-muted">Open command palette</span>
        </div>
        <div className="flex items-center gap-3">
          <ShortcutKey keys={["ctrl", "shift", "s"]} size="lg" />
          <span className="text-body-callout text-muted">Save all files</span>
        </div>
        <div className="flex items-center gap-3">
          <ShortcutKey keys={["esc"]} size="sm" variant="filled" />
          <span className="text-body-callout text-muted">Close dialog</span>
        </div>
        <div className="flex items-center gap-3">
          <ShortcutKey keys={["alt", "left"]} />
          <span className="text-body-callout text-muted">Navigate back</span>
        </div>
      </div>
    </Frame>
  );
}

function KbdDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Sizes & variants">
        <Frame label="sm · md · lg — default / ghost / solid">
          <div className="flex flex-wrap items-center gap-4">
            <Kbd size="sm">A</Kbd>
            <Kbd>B</Kbd>
            <Kbd size="lg">C</Kbd>
            <Kbd variant="ghost">D</Kbd>
            <Kbd variant="solid">E</Kbd>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="KbdSequence">
        <Frame label="Key combos, with symbol mapping" align="start">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <KbdSequence keys={["cmd", "k"]} symbols />
              <span className="text-body-callout text-muted">Open command palette</span>
            </div>
            <div className="flex items-center gap-3">
              <KbdSequence keys={["ctrl", "shift", "s"]} symbols size="lg" />
              <span className="text-body-callout text-muted">Save all files</span>
            </div>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function Modern3dKbdDemo() {
  return (
    <Frame label="Keycap física — relevo 3D via box-shadow">
      <div className="flex flex-wrap items-center gap-6">
        <Modern3dKbd symbol="⌘" label="command" />
        <Modern3dKbd symbol="⌥" label="option" />
        <Modern3dKbd symbol="⇧" label="shift" />
      </div>
    </Frame>
  );
}

function ModernDetailedKbdDemo() {
  return (
    <Frame label="Keycap detalhada — sombras em camadas, hover/active">
      <div className="flex flex-wrap items-center gap-4">
        <ModernDetailedKbd>⌘ K</ModernDetailedKbd>
        <ModernDetailedKbd>⌘ + Option + Shift + K</ModernDetailedKbd>
      </div>
    </Frame>
  );
}

function ConfettiButtonDemo() {
  return (
    <Frame label="Confetti Button — canvas confetti burst on click">
      <div className="flex flex-wrap gap-4 justify-center">
        <ConfettiButton intent="primary" size="lg" particleCount={80}>
          🎉 Celebrate!
        </ConfettiButton>
        <ConfettiButton intent="success" spread={160}>
          ✅ Success
        </ConfettiButton>
        <ConfettiButton intent="warning" particleCount={40}>
          ⚡ Action
        </ConfettiButton>
      </div>
    </Frame>
  );
}

function BentoGridDemo() {
  const items = [
    {
      id: 1,
      colSpan: 2 as const,
      rowSpan: 2 as const,
      children: (
        <div className="h-full flex flex-col gap-2 p-5 bg-patina/8">
          <span className="text-3xl">🚀</span>
          <p className="font-semibold text-foreground">Featured Item</p>
          <p className="text-body-caption text-muted">This cell spans 2 columns and 2 rows</p>
        </div>
      ),
    },
    {
      id: 2,
      children: (
        <div className="h-full flex flex-col gap-1 p-4 bg-kinpaku/8">
          <span className="text-2xl">📊</span>
          <p className="font-medium text-foreground text-body-callout">Analytics</p>
        </div>
      ),
    },
    {
      id: 3,
      children: (
        <div className="h-full flex flex-col gap-1 p-4 bg-success/8">
          <span className="text-2xl">✅</span>
          <p className="font-medium text-foreground text-body-callout">Status</p>
        </div>
      ),
    },
    {
      id: 4,
      colSpan: 3 as const,
      children: (
        <div className="h-full flex items-center gap-3 p-4 bg-violet/8">
          <span className="text-2xl">🎨</span>
          <p className="font-medium text-foreground text-body-callout">Wide card — spans full row</p>
        </div>
      ),
    },
  ];
  const wideItems = [
    {
      id: 1,
      colSpan: 4 as const,
      children: (
        <div className="h-full flex items-center gap-3 p-4 bg-info/8">
          <span className="text-2xl">📐</span>
          <p className="font-medium text-foreground text-body-callout">cols=4, colSpan=4 — full-width row</p>
        </div>
      ),
    },
    {
      id: 2,
      colSpan: 2 as const,
      children: (
        <div className="h-full flex items-center gap-3 p-4 bg-patina/8">
          <p className="font-medium text-foreground text-body-callout">colSpan 2</p>
        </div>
      ),
    },
    {
      id: 3,
      colSpan: 2 as const,
      children: (
        <div className="h-full flex items-center gap-3 p-4 bg-kinpaku/8">
          <p className="font-medium text-foreground text-body-callout">colSpan 2</p>
        </div>
      ),
    },
  ];
  return (
    <div className="flex flex-col w-full">
      <ShowcaseSection title="3 columns">
        <Frame label="Bento Grid — flexible CSS grid with col/row spans">
          <BentoGrid items={items} cols={3} gap={12} />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="4 columns, colSpan={4} for a full-width row">
        <Frame label="Bento Grid — cols=4">
          <BentoGrid items={wideItems} cols={4} gap={12} />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

/* ── Batch 4 demos ── */

function RadarChartDemo() {
  const axes = [
    { label: "Speed", max: 100 },
    { label: "Strength", max: 100 },
    { label: "Stamina", max: 100 },
    { label: "Agility", max: 100 },
    { label: "Intellect", max: 100 },
    { label: "Charisma", max: 100 },
  ];
  const series = [
    { label: "Hero A", data: [80, 60, 70, 90, 50, 40], color: "var(--ks-primary)" },
    { label: "Hero B", data: [50, 85, 55, 45, 90, 75], color: "var(--ks-kinpaku)" },
  ];
  return (
    <Frame label="Radar Chart — multi-series spider chart">
      <div className="flex justify-center">
        <RadarChart axes={axes} series={series} size={280} levels={4} showLegend />
      </div>
    </Frame>
  );
}

function RadialBarChartDemo() {
  const segments = [
    { label: "Chrome", value: 275 },
    { label: "Safari", value: 200 },
    { label: "Firefox", value: 187 },
    { label: "Edge", value: 173 },
    { label: "Other", value: 90 },
  ];
  return (
    <Frame label="Radial Bar Chart — multi-series concentric arcs">
      <div className="flex justify-center">
        <RadialBarChart segments={segments} size={260} showLegend showTooltip />
      </div>
    </Frame>
  );
}

function FunnelChartDemo() {
  const stages = [
    { label: "Visitors", value: 12000 },
    { label: "Sign-ups", value: 3600 },
    { label: "Activated", value: 1800 },
    { label: "Paid", value: 540 },
    { label: "Retained", value: 270 },
  ];
  return (
    <Frame label="Funnel Chart — conversion funnel with rates">
      <div className="w-full max-w-md mx-auto">
        <FunnelChart stages={stages} showValues showPercent showConversion />
      </div>
    </Frame>
  );
}

function StepFormDemo() {
  const [email, setEmail] = useState("");
  const steps = [
    {
      id: "account",
      title: "Account",
      description: "Set up your account credentials.",
      // validate real (não só decorativo) — exercita o caminho de erro do StepForm
      validate: () => (email.trim() ? true : "Email address is required."),
      content: (
        // Inputs cru reinventavam o Input CN (inclusive com focus:border-patina/60,
        // opacidade ad-hoc já banida) — trocado pelos componentes reais da lib
        <div className="flex flex-col gap-(--spacing-md)">
          <Input placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input type="password" placeholder="Password" />
        </div>
      ),
    },
    {
      id: "profile",
      title: "Profile",
      description: "Tell us a bit about yourself.",
      content: (
        <div className="flex flex-col gap-(--spacing-md)">
          <Input placeholder="Full name" />
          <Textarea rows={3} placeholder="Short bio…" />
        </div>
      ),
    },
    {
      id: "confirm",
      title: "Confirm",
      description: "Review and finalize your setup.",
      content: (
        <p className="text-body-callout text-muted">
          Everything looks good! Click <strong>Complete</strong> to finish.
        </p>
      ),
    },
  ];
  return (
    <Frame label="Step Form — multi-step with progress indicator">
      <div className="w-full max-w-lg mx-auto">
        <StepForm steps={steps} onComplete={() => {}} />
      </div>
    </Frame>
  );
}

function FeedbackWidgetDemo() {
  return (
    <div className="flex flex-wrap gap-6 justify-center">
      <Frame label="Stars">
        <FeedbackWidget type="stars" title="Rate your experience" />
      </Frame>
      <Frame label="NPS">
        <FeedbackWidget type="nps" title="How likely to recommend?" />
      </Frame>
      <Frame label="Emoji">
        <FeedbackWidget type="emoji" title="How do you feel?" />
      </Frame>
    </div>
  );
}

function InfiniteScrollDemo() {
  const [items, setItems] = useState(() => Array.from({ length: 8 }, (_, i) => i + 1));
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  function loadMore() {
    setLoading(true);
    setTimeout(() => {
      setItems((prev) => {
        const next = [...prev, ...Array.from({ length: 8 }, (_, i) => prev.length + i + 1)];
        if (next.length >= 32) setHasMore(false);
        return next;
      });
      setLoading(false);
    }, 800);
  }

  return (
    <Frame label="Infinite Scroll — load more on sentinel intersection">
      <div className="w-full max-w-sm mx-auto h-64 overflow-auto border border-rule rounded-(--radius-md)">
        <InfiniteScroll
          onLoadMore={loadMore}
          hasMore={hasMore}
          isLoading={loading}
          endMessage={<span>All {items.length} items loaded</span>}
        >
          {items.map((n) => (
            <div key={n} className="px-4 py-3 border-b border-rule text-body-callout text-foreground">
              Item #{n}
            </div>
          ))}
        </InfiniteScroll>
      </div>
    </Frame>
  );
}

function MorphingTextDemo() {
  return (
    <Frame label="Morphing Text — cycling animated words">
      <div className="flex flex-col items-center gap-4">
        <p className="text-heading-05 font-bold text-foreground">
          We build{" "}
          <MorphingText
            words={["interfaces", "experiences", "products", "systems"]}
            interval={2000}
            className="text-patina"
          />
        </p>
        <p className="text-body-callout text-muted">
          Fast{" "}
          <MorphingText
            words={["delivery", "iteration", "feedback", "learning"]}
            interval={1500}
            className="text-kinpaku font-semibold"
          />{" "}
          cycles
        </p>
      </div>
    </Frame>
  );
}

function CurrencyInputDemo() {
  const [usd, setUsd] = useState(1299.99);
  const [eur, setEur] = useState(0);
  return (
    <Frame label="Currency Input — formatted display, raw edit on focus">
      <div className="flex flex-col gap-4 w-72">
        <CurrencyInput value={usd} onChange={setUsd} currency="USD" locale="en-US" min={0} />
        <CurrencyInput value={eur} onChange={setEur} currency="EUR" locale="de-DE" min={0} max={10000} />
        <p className="text-body-caption text-faint">
          USD: {usd} · EUR: {eur}
        </p>
      </div>
    </Frame>
  );
}

function PasswordInputDemo() {
  return (
    <Frame label="Password Input — reveal toggle, optional strength meter">
      <div className="flex flex-col gap-4 w-72">
        <PasswordInput placeholder="Enter password" />
        <PasswordInput placeholder="With strength meter" showStrength defaultValue="Str0ng!Pass" />
        <PasswordInput placeholder="Invalid" invalid errorMessage="Password is too short." />
      </div>
    </Frame>
  );
}

function SearchInputDemo() {
  return (
    <Frame label="Search Input — clear button, loading, shortcut hint">
      <div className="flex flex-col gap-4 w-72">
        <SearchInput placeholder="Search…" shortcut="⌘K" />
        <SearchInput placeholder="Searching…" loading defaultValue="kikito" />
      </div>
    </Frame>
  );
}

function GrowingSearchDemo() {
  return (
    <Frame label="Pill que expande no foco + glow ao pressionar Enter" align="center">
      <GrowingSearch showToast={false} />
    </Frame>
  );
}

function NumberInputDemo() {
  const [qty, setQty] = useState(1);
  return (
    <Frame label="Number Input — stepper with min/max/step">
      <div className="flex flex-col gap-4 w-56">
        <NumberInput value={qty} onChange={setQty} min={0} max={10} step={1} />
        <NumberInput defaultValue={9.5} step={0.5} precision={1} allowDecimal prefix="$" />
      </div>
    </Frame>
  );
}

function PricingToggleDemo() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  return (
    <Frame label="Pricing Toggle — monthly/yearly with savings badge">
      <div className="flex flex-col items-center gap-6">
        <PricingToggle value={billing} onChange={setBilling} savingsLabel="Save 20%" />
        <div className="flex gap-8 text-center">
          <div>
            <p className="text-2xl font-bold text-foreground">${billing === "yearly" ? "15" : "19"}</p>
            <p className="text-body-caption text-muted">Pro / {billing === "yearly" ? "year" : "month"}</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">${billing === "yearly" ? "39" : "49"}</p>
            <p className="text-body-caption text-muted">Team / {billing === "yearly" ? "year" : "month"}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function SwipeCardDemo() {
  const initial = [
    {
      id: "1",
      children: (
        <div className="p-6 bg-raised rounded-(--radius-lg) border border-rule text-center w-72">
          <p className="font-semibold text-foreground">Design Tokens</p>
          <p className="text-body-caption text-faint mt-1">Color, spacing, typography</p>
          <p className="text-body-callout text-muted mt-2">Systematic design decisions captured as variables.</p>
        </div>
      ),
    },
    {
      id: "2",
      children: (
        <div className="p-6 bg-raised rounded-(--radius-lg) border border-rule text-center w-72">
          <p className="font-semibold text-foreground">Component API</p>
          <p className="text-body-caption text-faint mt-1">Props and variants</p>
          <p className="text-body-callout text-muted mt-2">Consistent, composable component interfaces.</p>
        </div>
      ),
    },
    {
      id: "3",
      children: (
        <div className="p-6 bg-raised rounded-(--radius-lg) border border-rule text-center w-72">
          <p className="font-semibold text-foreground">Accessibility</p>
          <p className="text-body-caption text-faint mt-1">ARIA and keyboard</p>
          <p className="text-body-callout text-muted mt-2">Built-in screen reader and keyboard support.</p>
        </div>
      ),
    },
    {
      id: "4",
      children: (
        <div className="p-6 bg-raised rounded-(--radius-lg) border border-rule text-center w-72">
          <p className="font-semibold text-foreground">Dark Mode</p>
          <p className="text-body-caption text-faint mt-1">CSS custom properties</p>
          <p className="text-body-callout text-muted mt-2">Automatic theme switching with token aliases.</p>
        </div>
      ),
    },
  ];
  const [stack, setStack] = useState(initial);

  return (
    <Frame label="Swipe Card — drag left/right to dismiss">
      <div className="flex flex-col items-center gap-12">
        <SwipeCard
          items={stack}
          onSwipeLeft={(id) => setStack((s) => s.filter((i) => i.id !== id))}
          onSwipeRight={(id) => setStack((s) => s.filter((i) => i.id !== id))}
        />
        <Button onClick={() => setStack(initial)} variant="ghost" size="xs">
          Reset stack
        </Button>
      </div>
    </Frame>
  );
}

function PinBoardDemo() {
  // notes/onChange: modo controlado (consumidor guarda o array e recebe cada
  // mudança via onChange) — recém-implementado, precisa de demo pra exercitar
  const [notes, setNotes] = useState<PinNote[]>([
    { id: "a", content: "Controlado via `notes`", color: "#bfdbfe", x: 24, y: 24, rotate: -2 },
    { id: "b", content: "onChange atualiza o pai", color: "#fef08a", x: 180, y: 70, rotate: 1 },
  ]);
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Pin Board — drag sticky notes freely (não controlado)">
        <div className="w-full">
          <PinBoard height={340} width="100%" />
        </div>
      </Frame>
      <Frame label={`Pin Board — controlado (${notes.length} notas)`}>
        <div className="w-full">
          <PinBoard height={260} width="100%" notes={notes} onChange={setNotes} />
        </div>
      </Frame>
    </div>
  );
}

/* ── Batch 5 demos ── */

function TypewriterDemo() {
  return (
    <Frame label="Typewriter — type, pause, delete, loop">
      <div className="flex flex-col items-center gap-6">
        <p className="text-heading-05 font-bold text-foreground">
          We design{" "}
          <Typewriter
            texts={["interfaces.", "experiences.", "systems.", "products."]}
            speed={70}
            deleteSpeed={35}
            className="text-patina"
          />
        </p>
        <p className="text-body-paragraph text-muted">
          <Typewriter
            texts={["Fast.", "Reliable.", "Beautiful.", "Accessible."]}
            speed={80}
            pauseDuration={1200}
            cursorChar="_"
            className="text-kinpaku font-semibold"
          />
        </p>
      </div>
    </Frame>
  );
}

function AudioWaveformDemo() {
  const [playing, setPlaying] = useState(false);
  return (
    <Frame label="Audio Waveform — animated bars when playing">
      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-6 items-center">
          <AudioWaveform playing={playing} bars={20} color="var(--ks-primary)" height={48} />
          <AudioWaveform playing={playing} bars={12} color="var(--ks-kinpaku)" height={36} />
          <AudioWaveform playing={playing} bars={30} color="var(--ks-violet)" height={42} />
        </div>
        <div className="flex gap-6 items-center">
          <AudioWaveform playing={playing} variant="wave" bars={24} color="var(--ks-success)" height={40} />
          <AudioWaveform playing={playing} variant="pulse" color="var(--ks-danger)" height={40} />
        </div>
        <Button onClick={() => setPlaying((p) => !p)} intent="primary" size="sm">
          {playing ? "⏸ Pause" : "▶ Play"}
        </Button>
      </div>
    </Frame>
  );
}

function TiltCardDemo() {
  return (
    <Frame label="Tilt Card — 3D mouse-tracked tilt with glare">
      <div className="flex flex-wrap gap-6 justify-center">
        <TiltCard maxTilt={12} glare>
          <div className="w-48 h-36 rounded-2xl bg-patina flex flex-col items-center justify-center gap-2">
            <span className="text-heading-04">🚀</span>
            <p className="font-semibold text-patina-fg text-body-callout">Hover me</p>
          </div>
        </TiltCard>
        <TiltCard maxTilt={18} scale={1.06} glare>
          <div className="w-48 h-36 rounded-2xl bg-gradient-to-br from-kinpaku to-violet flex flex-col items-center justify-center gap-2">
            <span className="text-heading-04">✨</span>
            {/* text-white: gradiente de 2 tokens (kinpaku→violet), sem par -fg único que garanta contraste */}
            <p className="font-semibold text-white text-body-callout">Gradient</p>
          </div>
        </TiltCard>
        <TiltCard maxTilt={8} glare={false}>
          <div className="w-48 h-36 rounded-2xl border border-rule bg-raised flex flex-col items-center justify-center gap-2">
            <span className="text-heading-04">🎯</span>
            <p className="font-semibold text-foreground text-body-callout">No glare</p>
          </div>
        </TiltCard>
      </div>
    </Frame>
  );
}

function OtpInputDemo() {
  const [val, setVal] = useState("");
  return (
    <Frame label="OTP Input — digit cells with paste and navigation">
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col gap-4 items-center">
          <p className="text-body-caption font-semibold text-muted">Outline (default)</p>
          <OtpInput length={6} onChange={setVal} onComplete={(v) => console.log("OTP:", v)} />
        </div>
        <div className="flex flex-col gap-4 items-center">
          <p className="text-body-caption font-semibold text-muted">Filled — large — masked</p>
          <OtpInput length={4} variant="filled" size="lg" mask />
        </div>
        <div className="flex flex-col gap-4 items-center">
          <p className="text-body-caption font-semibold text-muted">Underline — small</p>
          <OtpInput length={6} variant="underline" size="sm" />
        </div>
        {val && <p className="text-body-caption text-faint">Value: {val}</p>}
      </div>
    </Frame>
  );
}

function PhoneInputDemo() {
  const [phone, setPhone] = useState("");
  return (
    <Frame label="Phone Input — country selector with dial code">
      <div className="w-full max-w-xs flex flex-col gap-4">
        <PhoneInput onChange={setPhone} defaultCountry="BR" />
        <PhoneInput onChange={setPhone} defaultCountry="US" size="sm" placeholder="(555) 000-0000" />
        {phone && <p className="text-body-caption text-faint">{phone}</p>}
      </div>
    </Frame>
  );
}

function CountdownTimerDemo() {
  const [done, setDone] = useState(false);
  return (
    <Frame label="Countdown Timer — target date or seconds">
      <div className="flex flex-col items-center gap-6">
        {!done ? (
          <CountdownTimer seconds={90} showDays={false} onComplete={() => setDone(true)} />
        ) : (
          <div className="flex flex-col items-center gap-3">
            <p className="text-danger font-bold text-body-title">Time&apos;s up!</p>
            <Button onClick={() => setDone(false)} variant="ghost" size="xs">
              Reset
            </Button>
          </div>
        )}
        <CountdownTimer targetDate={new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)} showDays separator="·" />
      </div>
    </Frame>
  );
}

function ScrollSpyDemo() {
  const items = [
    { id: "intro", label: "Introduction", depth: 1 as const },
    { id: "install", label: "Installation", depth: 1 as const },
    { id: "config", label: "Configuration", depth: 1 as const },
    { id: "tokens", label: "Tokens", depth: 2 as const },
    { id: "usage", label: "Usage", depth: 1 as const },
  ];
  return (
    <Frame label="Scroll Spy — highlights active section on scroll">
      <div className="flex gap-6 w-full max-w-lg">
        <div className="w-44 shrink-0">
          <ScrollSpy items={items} />
        </div>
        {/* ScrollSpy rastreia o scroll da PÁGINA (window), não um painel isolado — os ids
            ficam no fluxo real da página (a página de showcase inteira já é rolável) pra
            servirem de alvo real de getElementById/scrollIntoView, sem simular um scroll
            container que o componente não foi desenhado pra suportar */}
        <div className="flex-1 text-body-callout text-muted flex flex-col gap-3">
          <p>Scroll the page to see the active item update.</p>
          {items.map((item) => (
            <p key={item.id} id={item.id} className="text-body-caption text-faint">
              #{item.id}
            </p>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function SidebarDemoIcon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

function SidebarDemo() {
  const [active, setActive] = useState("dashboard");
  return (
    <Frame label="app shell completo — provider + rail colapsável + mobile sheet (encolha a janela)">
      {/* [transform:translateZ(0)]: cria um containing block novo pro painel `position:fixed`
          da Sidebar ficar preso a ESTE container em vez da viewport real do browser — só assim
          dá pra mostrar o componente dentro de um card de demo (ver comentário no Sidebar.tsx
          sobre --sidebar-height, que resolve a ALTURA; isto resolve a POSIÇÃO). */}
      <div className="relative h-[480px] w-full overflow-hidden rounded-(--radius-lg) border border-rule [transform:translateZ(0)]">
        <SidebarProvider height="480px" defaultOpen>
          <Sidebar collapsible="icon">
            <SidebarHeader>
              <div className="flex items-center gap-(--spacing-sm) px-(--spacing-sm) py-(--spacing-2xs)">
                <div className="size-6 rounded-(--radius-sm) bg-patina shrink-0" />
                <span className="text-body-callout font-semibold text-foreground group-data-[collapsible=icon]:hidden">
                  Kikito TV
                </span>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Plataforma</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={active === "dashboard"}
                        tooltip="Dashboard"
                        onClick={() => setActive("dashboard")}
                      >
                        <SidebarDemoIcon path="M3 12l9-9 9 9M5 10v10h14V10" />
                        <span>Dashboard</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={active === "projetos"}
                        tooltip="Projetos"
                        onClick={() => setActive("projetos")}
                      >
                        <SidebarDemoIcon path="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
                        <span>Projetos</span>
                      </SidebarMenuButton>
                      <SidebarMenuBadge>12</SidebarMenuBadge>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={active === "config"}
                        tooltip="Configurações"
                        onClick={() => setActive("config")}
                      >
                        <SidebarDemoIcon path="M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z" />
                        <span>Configurações</span>
                      </SidebarMenuButton>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="#">Perfil</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="#">Equipe</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Juan Marcos">
                    <SidebarDemoIcon path="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                    <span>Juan Marcos</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
          </Sidebar>
          <SidebarInset>
            <header className="flex items-center gap-(--spacing-sm) p-(--spacing-md) border-b border-rule shrink-0">
              <SidebarTrigger />
              <span className="text-body-callout font-medium text-foreground capitalize">{active}</span>
            </header>
            <div className="p-(--spacing-lg) text-body-callout text-faint">
              Conteúdo principal — troque de item no menu.
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </Frame>
  );
}

function SidePanelDemo() {
  return (
    <Frame label="Side Panel — collapsible split layout">
      <div className="w-full h-64 rounded-(--radius-md) overflow-hidden border border-rule">
        {/* defaultOpen: sem isso o painel abre COLAPSADO (default real do componente é
            false) -- quem visita a pagina via demo so via "Main Content" + uma seta
            obscura, nao o layout dividido que o proprio label do Frame promete. */}
        <SidePanel
          panelWidth={180}
          defaultOpen
          panel={
            <div className="p-4 flex flex-col gap-2 h-full">
              <p className="text-body-caption font-semibold text-muted uppercase tracking-wide">Navigation</p>
              {["Overview", "Components", "Tokens", "Docs"].map((item) => (
                <button
                  key={item}
                  className="text-left text-body-callout text-foreground hover:text-patina transition-colors py-1 px-2 rounded-(--radius-sm) hover:bg-patina/8"
                >
                  {item}
                </button>
              ))}
            </div>
          }
        >
          <div className="p-6 h-full flex flex-col gap-3">
            <p className="text-body-callout font-semibold text-foreground">Main Content</p>
            <p className="text-body-callout text-muted">
              Click the toggle button on the panel edge to collapse/expand the side panel.
            </p>
          </div>
        </SidePanel>
      </div>
    </Frame>
  );
}

function StatDemo() {
  const UpIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
      <path d="M13 13l6 6" />
    </svg>
  );
  const UsersIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
  return (
    <Frame label="Stat — value card with trend, icon and intent">
      <div className="flex flex-wrap gap-4 justify-center">
        <Stat
          label="Monthly Revenue"
          value="$42,890"
          trend="up"
          trendValue="+12%"
          description="vs last month"
          intent="primary"
          icon={<UpIcon />}
        />
        <Stat
          label="Active Users"
          value="8,214"
          trend="up"
          trendValue="+4.3%"
          description="last 30 days"
          intent="success"
          icon={<UsersIcon />}
        />
        <Stat label="Churn Rate" value="2.1%" trend="down" trendValue="-0.4%" description="improved" intent="warning" />
        <Stat label="Loading…" value="—" loading intent="default" />
      </div>
    </Frame>
  );
}

function ToastDemoInner() {
  const { toast } = useToast();
  return (
    <Frame label="Toast — notification system with context provider">
      <div className="flex flex-wrap gap-3 justify-center">
        {(["info", "success", "warning", "danger", "neutral"] as const).map((intent) => (
          <Button
            key={intent}
            variant="outline"
            size="sm"
            onClick={() =>
              toast({
                intent,
                title: `${intent.charAt(0).toUpperCase() + intent.slice(1)}`,
                message: `This is a ${intent} toast notification.`,
              })
            }
            className="capitalize"
          >
            {intent}
          </Button>
        ))}
        <Button
          intent="primary"
          size="sm"
          onClick={() =>
            toast({
              intent: "success",
              variant: "solid",
              title: "Solid variant",
              message: "Same toast, solid background.",
            })
          }
        >
          Solid
        </Button>
        <Button
          intent="secondary"
          size="sm"
          onClick={() =>
            toast({
              intent: "warning",
              variant: "solid",
              title: "Solid warning",
              message: "Icon and action must stay legible here too.",
              action: { label: "Undo", onClick: () => {} },
            })
          }
        >
          Solid warning
        </Button>
      </div>
    </Frame>
  );
}

function ToastDemo() {
  return (
    <ToastProvider placement="bottom-right">
      <ToastDemoInner />
    </ToastProvider>
  );
}

function DynamicIslandNotificationDemo() {
  const [open, setOpen] = useState(false);
  return (
    <Frame label="Dynamic Island Notification — pílula expansível estilo iOS" noPad>
      <div className="relative h-64 w-full">
        <DynamicIslandNotification
          open={open}
          onClose={() => setOpen(false)}
          title="Kikito lançou uma nova versão"
          message="Uma nova versão com várias funcionalidades e correções de bugs. Atualize o app pra aproveitar."
        />
        {!open && (
          <div className="flex h-full items-end justify-center pb-8">
            <Button onClick={() => setOpen(true)} size="sm">
              Mostrar notificação
            </Button>
          </div>
        )}
      </div>
    </Frame>
  );
}

/* ── Batch 6 demos ── */

function ScrollRevealDemo() {
  const [tick, setTick] = useState(0);
  return (
    <Frame label="Scroll Reveal — animações de fade/slide ao entrar na viewport">
      <div className="flex flex-col gap-4 items-center">
        <div className="flex flex-wrap gap-4 justify-center">
          {(["fade", "slide-up", "slide-left", "zoom"] as const).map((anim) => (
            <ScrollReveal key={`${tick}-${anim}`} animation={anim} duration={600} once={false}>
              <div className="w-32 h-20 rounded-(--radius-md) bg-raised border border-rule flex items-center justify-center text-body-caption text-muted font-medium capitalize">
                {anim}
              </div>
            </ScrollReveal>
          ))}
        </div>
        <Button variant="outline" intent="neutral" size="sm" onClick={() => setTick((t) => t + 1)}>
          Repetir animação
        </Button>
      </div>
    </Frame>
  );
}

function SlideInOnScrollDemo() {
  return (
    <Frame label="Slide In On Scroll — ligado ao progresso real do scroll (animation-timeline: view())" noPad>
      <div className="h-40 w-full overflow-y-auto rounded-(--radius-lg) border border-rule bg-canvas p-4">
        <div className="flex h-64 flex-col items-center justify-end gap-3 text-body-caption text-faint">
          <p>Role pra cima dentro deste quadro ↑</p>
        </div>
        <SlideInOnScroll className="mb-2">
          <div className="flex h-16 items-center justify-center rounded-(--radius-md) bg-raised border border-rule text-body-callout text-muted">
            Desliza ao entrar no viewport
          </div>
        </SlideInOnScroll>
        <div className="h-40" />
      </div>
    </Frame>
  );
}

function BlurAppearDemo() {
  const [show, setShow] = useState(true);
  return (
    <Frame label="Blur Appear — transição de entrada ao montar (não é disparada por scroll)">
      <div className="flex flex-col items-center gap-4">
        <AnimatePresence mode="wait">
          {show && (
            <BlurAppear key="blur-appear-demo">
              <div className="flex h-20 w-32 items-center justify-center rounded-(--radius-md) border border-rule bg-raised text-body-caption font-medium text-muted">
                Kikito CN
              </div>
            </BlurAppear>
          )}
        </AnimatePresence>
        <Button variant="outline" intent="neutral" size="sm" onClick={() => setShow((s) => !s)}>
          {show ? "Esconder" : "Mostrar"}
        </Button>
      </div>
    </Frame>
  );
}

function TextGradientDemo() {
  return (
    <Frame label="Text Gradient — gradient text with optional animation">
      <div className="flex flex-col items-center gap-4">
        <TextGradient
          from="var(--ks-primary)"
          to="var(--ks-kinpaku)"
          as="h2"
          className="text-heading-02 font-extrabold"
        >
          Kikito Design
        </TextGradient>
        <TextGradient from="#a78bfa" to="#38bdf8" direction="135deg" as="h3" className="text-heading-05 font-bold">
          Purple to Sky
        </TextGradient>
        <TextGradient
          from="var(--ks-primary)"
          via="var(--ks-violet)"
          to="var(--ks-kinpaku)"
          animate
          as="p"
          className="text-body-title font-semibold"
        >
          Animated gradient flow
        </TextGradient>
      </div>
    </Frame>
  );
}

function TextShineDemo() {
  return (
    <Frame label="Text Shine — brightness sweep loops across the text">
      <div className="flex flex-col items-center gap-4">
        <TextShine as="h2" className="text-heading-02 font-extrabold">
          Kikito Design
        </TextShine>
        <TextShine as="p" duration={2.5} className="text-body-title font-semibold">
          Faster sweep (2.5s)
        </TextShine>
      </div>
    </Frame>
  );
}

function GlowTextDemo() {
  return (
    <Frame label="Glow Text — halo estático em camadas de drop-shadow (herda a cor via currentColor)">
      <GlowText className="text-heading-02 font-extrabold text-patina">Kikito Design</GlowText>
    </Frame>
  );
}

function VariableFontCursorDemo() {
  return (
    <Frame label="Variable Font Cursor — peso da fonte reage à proximidade do cursor">
      <VariableFontCursor className="text-heading-02 text-foreground" radiusPx={80}>
        Kikito Design System
      </VariableFontCursor>
    </Frame>
  );
}

function TextWaveDemo() {
  return (
    <Frame label="Text Wave — per-character opacity shimmer, staggered">
      <div className="flex flex-col items-center gap-4">
        <TextWave className="text-heading-03 font-extrabold text-foreground">Kikito Design</TextWave>
        <TextWave duration={0.8} staggerDelay={0.03} className="text-body-title font-semibold text-foreground">
          Faster wave
        </TextWave>
      </div>
    </Frame>
  );
}

function TextGenerateDemo() {
  return (
    <Frame label="Text Generate — word-by-word fade + deblur on mount">
      <TextGenerate
        words="Componentes prontos, adaptados aos tokens da Kikito CN."
        className="max-w-md text-center text-heading-05 text-foreground"
      />
    </Frame>
  );
}

function FlipWordsDemo() {
  return (
    <Frame label="Flip Words — spring entry, per-letter blur-in">
      <div className="flex items-center gap-2 text-heading-04 font-bold text-foreground">
        <span>Construa interfaces</span>
        <FlipWords words={["rápidas", "acessíveis", "consistentes", "bonitas"]} className="text-patina" />
      </div>
    </Frame>
  );
}

function WordListSwapDemo() {
  return (
    <Frame label="Word List Swap — troca vertical estilo odômetro, staggerizada por caractere">
      <div className="flex items-center gap-2 text-heading-04 font-bold text-foreground">
        <span>Construa interfaces</span>
        <WordListSwap
          words={["rápidas", "acessíveis", "consistentes", "bonitas"]}
          className="text-patina"
          staggerDuration={0.03}
        />
      </div>
    </Frame>
  );
}

function ColourfulTextDemo() {
  return (
    <Frame label="Colourful Text — per-character colour cycling with jitter">
      <span className="text-heading-03 font-extrabold">
        <ColourfulText text="Kikito CN" />
      </span>
    </Frame>
  );
}

function TextHoverEffectDemo() {
  return (
    <Frame label="Text Hover Effect — passe o mouse pra revelar o gradiente sob a máscara">
      <div className="h-40 w-full max-w-md">
        <TextHoverEffect text="KIKITO" />
      </div>
    </Frame>
  );
}

function EncryptedTextDemo() {
  return (
    <Frame label="Encrypted Text — decodifica ao entrar na viewport">
      <span className="font-mono text-heading-05 text-foreground">
        <EncryptedText text="acesso concedido" />
      </span>
    </Frame>
  );
}

function ScrambleHoverDemo() {
  return (
    <Frame label="Scramble Hover — passe o mouse pra decodificar">
      <span className="font-mono text-heading-05 text-foreground">
        <ScrambleHover text="passe o mouse aqui" scrambledClassName="text-muted" />
      </span>
    </Frame>
  );
}

function SquigglyTextDemo() {
  return (
    <Frame label="Squiggly Text — wobble por filtro SVG feTurbulence">
      <SquigglyText className="text-heading-02 font-extrabold text-foreground">Kikito</SquigglyText>
    </Frame>
  );
}

function LayoutTextFlipDemo() {
  return (
    <Frame label="Layout Text Flip — modo label e modo container">
      <div className="flex flex-col items-center gap-6">
        <LayoutTextFlip text="Kikito CN é" words={["rápido", "acessível", "consistente", "bonito"]} />
        <LayoutTextFlip variant="container" words={["better", "modern", "beautiful", "awesome"]} />
      </div>
    </Frame>
  );
}

function TextRevealCardDemo() {
  return (
    <Frame label="Text Reveal Card — passe o mouse pra varrer o texto escondido">
      <TextRevealCard text="Você conhece o efeito" revealText="Agora você viu ✦">
        <TextRevealCardTitle>Passe o mouse sobre o card</TextRevealCardTitle>
        <TextRevealCardDescription>O texto de baixo aparece conforme o cursor varre.</TextRevealCardDescription>
      </TextRevealCard>
    </Frame>
  );
}

function GlareCardDemo() {
  return (
    <Frame label="Glare Card — passe o mouse pra ver o foil holográfico">
      <GlareCard className="flex flex-col items-center justify-center gap-2 p-6">
        <span className="text-body-caption font-semibold uppercase tracking-[0.1em] text-faint">Kikito CN</span>
        <span className="text-heading-04 font-extrabold text-foreground">Holographic</span>
      </GlareCard>
    </Frame>
  );
}

function CometCardDemo() {
  return (
    <Frame label="Comet Card — tilt por spring + glare que segue o cursor">
      <CometCard className="w-64">
        <div className="rounded-(--radius-xl) border border-rule bg-raised p-8 text-center">
          <p className="text-body-caption text-faint">Kikito CN</p>
          <p className="mt-2 text-heading-05 font-bold text-foreground">Comet Card</p>
        </div>
      </CometCard>
    </Frame>
  );
}

function Card3DDemo() {
  return (
    <Frame label="3D Card — elementos flutuam em profundidade no hover" noPad>
      <Card3DContainer>
        <Card3DBody className="h-auto w-80 rounded-(--radius-xl) border border-rule bg-raised p-6">
          <Card3DItem translateZ={50} className="text-heading-05 font-bold text-foreground">
            Kikito CN
          </Card3DItem>
          <Card3DItem as="p" translateZ={60} className="mt-2 text-body-callout text-muted">
            Passe o mouse — o título e o texto flutuam em profundidades diferentes.
          </Card3DItem>
          <Card3DItem
            translateZ={80}
            className="mt-4 rounded-(--radius-sm) bg-patina px-4 py-2 text-body-caption font-bold text-patina-fg"
          >
            Botão flutuante
          </Card3DItem>
        </Card3DBody>
      </Card3DContainer>
    </Frame>
  );
}

function WobbleCardDemo() {
  return (
    <Frame label="Wobble Card — cambaleia seguindo o mouse (sem rotação)">
      <WobbleCard containerClassName="max-w-sm">
        <p className="text-body-title font-bold text-patina-fg">Kikito CN</p>
        <p className="mt-2 text-body-callout text-patina-fg/80">Cards com elasticidade pra hero e marketing.</p>
      </WobbleCard>
    </Frame>
  );
}

function WorldMapDemo() {
  return (
    <Frame label="World Map — arcos animados entre coordenadas" noPad>
      <div className="mx-auto max-w-3xl p-(--spacing-lg)">
        <WorldMap
          dots={[
            {
              start: { lat: -23.55, lng: -46.63, label: "São Paulo" },
              end: { lat: 40.71, lng: -74.0, label: "Nova York" },
            },
            { start: { lat: -23.55, lng: -46.63 }, end: { lat: 51.51, lng: -0.13, label: "Londres" } },
            { start: { lat: -23.55, lng: -46.63 }, end: { lat: 35.68, lng: 139.69, label: "Tóquio" } },
            { start: { lat: 51.51, lng: -0.13 }, end: { lat: -33.87, lng: 151.21, label: "Sydney" } },
          ]}
        />
      </div>
    </Frame>
  );
}

function EvervaultCardDemo() {
  return (
    <Frame label="Evervault Card — matriz de caracteres revelada sob o cursor">
      <div className="h-64 w-64">
        <EvervaultCard text="K" />
      </div>
    </Frame>
  );
}

function PinContainerDemo() {
  return (
    <Frame label="3D Pin — o card tomba pra trás no hover" noPad>
      <div className="flex h-80 items-center justify-center">
        <PinContainer title="cn.kikito.tv" href="https://cn.kikito.tv">
          <div className="flex h-40 w-60 flex-col p-2 text-white">
            <p className="text-body-callout font-bold">Kikito CN</p>
            <p className="mt-1 text-body-caption text-white/70">Design system com 200+ componentes.</p>
          </div>
        </PinContainer>
      </div>
    </Frame>
  );
}

function DraggableCardDemo() {
  return (
    <Frame label="Draggable Card — arraste e arremesse o card" noPad>
      <DraggableCardContainer className="flex h-80 items-center justify-center">
        <DraggableCardBody className="min-h-0 w-64 p-6">
          <p className="text-body-title font-bold text-foreground">Kikito CN</p>
          <p className="mt-2 text-body-callout text-muted">Segure e jogue — a física cuida do resto.</p>
        </DraggableCardBody>
      </DraggableCardContainer>
    </Frame>
  );
}

const LAYOUT_GRID_CARDS = [
  {
    id: 1,
    className: "md:col-span-2",
    thumbnail:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23234E52'/%3E%3C/svg%3E",
    alt: "Bloco verde",
    content: <p className="text-body-title font-bold text-white">Patina</p>,
  },
  {
    id: 2,
    className: "col-span-1",
    thumbnail:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect width='400' height='400' fill='%237C2D12'/%3E%3C/svg%3E",
    alt: "Bloco laranja",
    content: <p className="text-body-title font-bold text-white">Kinpaku</p>,
  },
  {
    id: 3,
    className: "col-span-1",
    thumbnail:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect width='400' height='400' fill='%234C1D95'/%3E%3C/svg%3E",
    alt: "Bloco violeta",
    content: <p className="text-body-title font-bold text-white">Violet</p>,
  },
  {
    id: 4,
    className: "md:col-span-2",
    thumbnail:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23831843'/%3E%3C/svg%3E",
    alt: "Bloco rosa",
    content: <p className="text-body-title font-bold text-white">Rose</p>,
  },
];

function LayoutGridDemo() {
  return (
    <Frame label="Layout Grid — clique num card pra expandir" noPad>
      <div className="h-[28rem] w-full">
        <LayoutGrid cards={LAYOUT_GRID_CARDS} />
      </div>
    </Frame>
  );
}

const APPLE_CAROUSEL_CARDS = [
  {
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='600'%3E%3Crect width='400' height='600' fill='%23234E52'/%3E%3C/svg%3E",
    title: "Design tokens",
    category: "Fundamentos",
    content: <p className="text-body-paragraph text-muted">Cores, tipografia, espaçamento e motion num só lugar.</p>,
  },
  {
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='600'%3E%3Crect width='400' height='600' fill='%234C1D95'/%3E%3C/svg%3E",
    title: "200+ componentes",
    category: "Biblioteca",
    content: <p className="text-body-paragraph text-muted">Instale via npx kikitocn add.</p>,
  },
  {
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='600'%3E%3Crect width='400' height='600' fill='%23831843'/%3E%3C/svg%3E",
    title: "Dark & light",
    category: "Temas",
    content: <p className="text-body-paragraph text-muted">Todo componente reativo ao tema.</p>,
  },
];

function AppleCardsCarouselDemo() {
  return (
    <Frame label="Apple Cards Carousel — clique num card pra abrir em tela cheia" noPad>
      <AppleCarousel
        items={APPLE_CAROUSEL_CARDS.map((card, i) => (
          <AppleCard key={card.title} card={card} index={i} layout />
        ))}
      />
    </Frame>
  );
}

function NumberPadDemo() {
  const [pin, setPin] = useState("");
  return (
    <Frame label="Number Pad — PIN input with masked dots">
      <div className="flex flex-col items-center gap-4">
        <NumberPad maxLength={4} onChange={setPin} onComplete={(v) => alert(`PIN: ${v}`)} />
        {pin && <p className="text-body-caption text-faint">Length: {pin.length}/4</p>}
      </div>
    </Frame>
  );
}

function SpotlightDemo() {
  return (
    <Frame label="Spotlight — mouse-tracked radial glow overlay">
      {/* bg-[#0a0a0f]/text-white: backdrop propositalmente escuro pra exibir o efeito de
          glow radial, independente do tema claro/escuro do site (no token equivalent) */}
      <Spotlight color="rgba(120,80,255,0.3)" size={320} className="w-full rounded-(--radius-lg) bg-[#0a0a0f] p-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-heading-05 font-bold text-white">Spotlight Effect</p>
          <p className="text-white/50 text-body-callout">Move your cursor over this area</p>
        </div>
      </Spotlight>
    </Frame>
  );
}

function GridPatternDemo() {
  return (
    <Frame label="Grid Pattern — SVG repeating background decoration">
      <div className="flex flex-wrap gap-4 justify-center">
        {(["dots", "grid", "cross", "lines", "dashed"] as const).map((type) => (
          <GridPattern
            key={type}
            type={type}
            size={20}
            color="var(--ks-primary)"
            opacity={0.3}
            className="w-32 h-24 rounded-(--radius-md) border border-rule"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-body-caption font-semibold text-foreground bg-raised/80 px-2 py-0.5 rounded-(--radius-sm)">
                {type}
              </span>
            </div>
          </GridPattern>
        ))}
      </div>
    </Frame>
  );
}

function NewsletterFormDemo() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <Frame label="Card variant">
        <NewsletterForm variant="card" onSubmit={async () => {}} />
      </Frame>
      <Frame label="Inline variant">
        <NewsletterForm variant="inline" title="Get updates" onSubmit={async () => {}} />
      </Frame>
    </div>
  );
}

function VideoCardDemo() {
  const cards = [
    {
      title: "Getting Started",
      description: "Set up your first project in minutes.",
      duration: "4:32",
      category: "Tutorial",
      views: 12400,
      poster: "https://picsum.photos/seed/vid1/640/360",
    },
    {
      title: "Advanced Patterns",
      description: "Deep dive into composition strategies.",
      duration: "18:07",
      category: "Advanced",
      views: 5890,
      poster: "https://picsum.photos/seed/vid2/640/360",
    },
    {
      title: "Hover to preview",
      description: "Hover the thumbnail to play a muted preview.",
      duration: "0:10",
      category: "Demo",
      views: "1.2K",
      poster: "https://picsum.photos/seed/vid3/640/360",
      src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      href: "#",
    },
    {
      title: "No poster fallback",
    },
  ];
  return (
    <Frame label="Video Card — thumbnail with play overlay and metadata">
      <div className="flex flex-wrap gap-4 justify-center">
        {cards.map((c) => (
          <VideoCard key={c.title} {...c} className="w-64" />
        ))}
      </div>
    </Frame>
  );
}

function CommandBarDemo() {
  const actions = [
    { id: "home", label: "Go to Home", icon: "🏠", shortcut: ["G", "H"], group: "Navigation", onSelect: () => {} },
    { id: "cn", label: "Open CN Library", icon: "🎨", shortcut: ["G", "C"], group: "Navigation", onSelect: () => {} },
    { id: "theme", label: "Toggle Dark Mode", icon: "🌙", shortcut: ["⌘", "\\"], group: "Actions", onSelect: () => {} },
    { id: "copy", label: "Copy Page URL", icon: "📋", shortcut: ["⌘", "K"], group: "Actions", onSelect: () => {} },
    { id: "logout", label: "Sign Out", icon: "👋", group: "Account", onSelect: () => {} },
  ];
  return (
    <Frame label="Command Bar — inline command search with groups and shortcuts">
      <div className="w-full max-w-sm mx-auto">
        <CommandBar actions={actions} placeholder="Search commands…" />
      </div>
    </Frame>
  );
}

function QuickActionsDemo() {
  const PlusIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
  const EditIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
  const ShareIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
  const TrashIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4h6v2" />
    </svg>
  );
  const actions = [
    { id: "new", icon: <PlusIcon />, label: "New item", intent: "primary" as const, onClick: () => {} },
    { id: "edit", icon: <EditIcon />, label: "Edit", intent: "neutral" as const, onClick: () => {} },
    { id: "share", icon: <ShareIcon />, label: "Share", intent: "success" as const, onClick: () => {} },
    { id: "del", icon: <TrashIcon />, label: "Delete", intent: "danger" as const, onClick: () => {} },
  ];
  return (
    <Frame label="Quick Actions — expandable FAB with animated action buttons">
      <div className="flex flex-wrap gap-12 justify-center py-8">
        <div className="flex flex-col items-center gap-2">
          <QuickActions actions={actions} placement="top" triggerIcon={<PlusIcon />} />
          <span className="text-body-caption text-faint mt-2">top</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <QuickActions actions={actions} placement="right" triggerIcon={<PlusIcon />} />
          <span className="text-body-caption text-faint mt-2">right</span>
        </div>
      </div>
    </Frame>
  );
}

function QuoteBlockDemo() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-lg">
      <Frame label="Default — with author, role and avatar" align="start">
        {/* eslint-disable-next-line jsx-a11y/aria-role -- `role` aqui é a prop de cargo do
            QuoteBlock (job title), não o atributo ARIA nativo; falso positivo do lint */}
        <QuoteBlock author="Ada Lovelace" role="Mathematician" avatarFallback="AL">
          The Analytical Engine has no pretensions whatever to originate anything. It can do whatever we know how to
          order it to perform.
        </QuoteBlock>
      </Frame>
      <Frame label="Variants" align="start">
        <div className="flex flex-col gap-4 w-full">
          <QuoteBlock variant="bordered" author="Grace Hopper">
            The most dangerous phrase in the language is, &ldquo;We&apos;ve always done it this way.&rdquo;
          </QuoteBlock>
          <QuoteBlock variant="filled" author="Alan Turing">
            Sometimes it is the people no one imagines anything of who do the things that no one can imagine.
          </QuoteBlock>
          <QuoteBlock variant="minimal">Simplicity is the ultimate sophistication.</QuoteBlock>
        </div>
      </Frame>
    </div>
  );
}

function ModernSimpleQuoteDemo() {
  return (
    <Frame label="Modern Simple Quote — aspas flanqueando o texto, borda de destaque à esquerda" align="start">
      <ModernSimpleQuote
        quote="I have not failed. I've just found 10,000 ways that won't work."
        author="Thomas A. Edison"
      />
    </Frame>
  );
}

function MiniMapDemo() {
  const sections = [
    { id: "mm-s1", label: "Introdução" },
    { id: "mm-s2", label: "Instalação" },
    { id: "mm-s3", label: "Configuração" },
    { id: "mm-s4", label: "Uso" },
    { id: "mm-s5", label: "API" },
  ];
  const [activeId, setActiveId] = useState("mm-s1");
  const containerRef = useRef<HTMLDivElement>(null);

  const navigate = (id: string) => {
    setActiveId(id);
    const el = containerRef.current?.querySelector(`#${id}`) as HTMLElement | null;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <Frame label="Mini Map — navegação por seções com dots interativos">
      <div className="flex items-start gap-4">
        {/* position="left": mesma seção ativa, label aparece antes do dot */}
        <MiniMap sections={sections} activeId={activeId} onNavigate={navigate} position="left" />
        <MiniMap sections={sections} activeId={activeId} onNavigate={navigate} position="right" />
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto rounded-(--radius-md) border border-rule"
          style={{ height: 200 }}
          onScroll={(e) => {
            const container = e.currentTarget;
            const items = sections.map((s) => ({
              id: s.id,
              top: (container.querySelector(`#${s.id}`) as HTMLElement | null)?.offsetTop ?? 0,
            }));
            const scrollTop = container.scrollTop + 40;
            const active = [...items].reverse().find((s) => s.top <= scrollTop);
            if (active) setActiveId(active.id);
          }}
        >
          {sections.map((s) => (
            <div key={s.id} id={s.id} className="p-4 border-b border-rule last:border-0">
              <p className="text-body-callout font-semibold text-foreground">{s.label}</p>
              <p className="text-body-caption text-muted mt-0.5">Clique no dot para navegar até aqui.</p>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function ParticleFieldDemo() {
  return (
    <Frame label="Particle Field — canvas animation with floating connected particles">
      <div className="flex flex-col gap-4 w-full">
        <ParticleField count={50} color="120,80,255" speed={0.4} height={200} width="100%" />
        <ParticleField count={90} color="16,185,129" speed={0.8} size={1.5} height={200} width="100%" />
      </div>
    </Frame>
  );
}

function ThemeSelectorDemo() {
  const [theme, setTheme] = useState("ocean");
  const themes = [
    { id: "ocean", label: "Ocean", colors: ["#0ea5e9", "#38bdf8", "#7dd3fc", "#0c4a6e"] },
    { id: "forest", label: "Forest", colors: ["#22c55e", "#4ade80", "#86efac", "#14532d"] },
    { id: "sunset", label: "Sunset", colors: ["#f97316", "#fb923c", "#fdba74", "#7c2d12"] },
    { id: "violet", label: "Violet", colors: ["#8b5cf6", "#a78bfa", "#c4b5fd", "#2e1065"] },
  ];
  return (
    <Frame label="Theme Selector — color palette picker with active checkmark">
      <div className="flex flex-col gap-3 w-full max-w-lg">
        <ThemeSelector themes={themes} value={theme} onChange={setTheme} />
        <p className="text-body-callout text-muted">
          Selected: <code className="text-patina">{theme}</code>
        </p>
      </div>
    </Frame>
  );
}

function PillSwitchThemeDemo() {
  return (
    <Frame label="Pill Switch Theme — pill sol/lua com opção de sistema no hover">
      <PillSwitchTheme />
    </Frame>
  );
}

function ThemeSwitcherDemo() {
  return (
    <Frame label="Theme Switcher — orbe gradiente com rótulo Light/Dark">
      <ThemeSwitcher />
    </Frame>
  );
}

function CreditCardDemo() {
  const [showBack, setShowBack] = useState(false);
  return (
    <Frame label="Credit Card — 3D flip card with front/back faces">
      <div className="flex flex-col items-center gap-4">
        <CreditCard
          number="4111111111111111"
          name="JANE DOE"
          expiry="12/28"
          cvv="•••"
          brand="visa"
          variant="dark"
          showBack={showBack}
        />
        <Button onClick={() => setShowBack((v) => !v)} variant="outline" intent="neutral" size="sm">
          {showBack ? "Show Front" : "Show Back"}
        </Button>
        <div className="flex flex-wrap justify-center gap-4">
          <CreditCard number="5500005555555559" name="Mastercard" expiry="09/27" brand="mastercard" variant="light" />
          <CreditCard number="371449635398431" name="Amex" expiry="03/29" brand="amex" variant="gradient" />
        </div>
      </div>
    </Frame>
  );
}

function AvatarGroupDemo() {
  const avatars = [
    { name: "Alice Johnson" },
    { name: "Bob Smith" },
    { name: "Carol Davis" },
    { name: "Dan Wilson" },
    { name: "Eve Martinez" },
    { name: "Frank Lee" },
    { name: "Grace Kim" },
  ];
  return (
    <Frame label="Avatar Group — overlapping initials stack with overflow counter">
      <div className="flex flex-col items-center gap-6">
        <AvatarGroup avatars={avatars} max={4} size="lg" overlap="md" />
        <AvatarGroup avatars={avatars} max={5} size="md" overlap="sm" />
        <AvatarGroup avatars={avatars.slice(0, 3)} max={4} size="sm" overlap="sm" />
      </div>
    </Frame>
  );
}

function EmptyStateDemo() {
  const Icon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4M12 10v6m-3-3h6"
      />
    </svg>
  );
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="With icon, description and action">
          <EmptyState
            icon={<Icon />}
            title="No results found"
            description="Try adjusting your search filters or add new items to see them here."
            action={
              <Button intent="primary" size="sm">
                Add item
              </Button>
            }
          />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="sm · md · lg">
          <div className="flex flex-col divide-y divide-rule w-full">
            <EmptyState size="sm" icon={<Icon />} title="Small" description="Compact variant." />
            <EmptyState size="md" icon={<Icon />} title="Medium (default)" description="Standard variant." />
            <EmptyState size="lg" icon={<Icon />} title="Large" description="Roomy variant." />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function TimelineDemo() {
  const items = [
    {
      title: "Order placed",
      timestamp: "10:00 AM",
      status: "complete" as const,
      description: "Your order #1042 has been confirmed.",
    },
    {
      title: "Processing",
      timestamp: "10:15 AM",
      status: "complete" as const,
      description: "Items picked and packed.",
    },
    {
      title: "Shipped",
      timestamp: "11:30 AM",
      status: "active" as const,
      description: "Package dispatched via courier.",
    },
    { title: "Out for delivery", timestamp: "Expected 3 PM", status: "pending" as const },
    { title: "Delivered", timestamp: "Expected 3–5 PM", status: "pending" as const },
  ];
  const scrollProgressItems = [
    {
      title: "2024",
      content: (
        <p className="text-body-callout text-muted">
          Lançamento do Kikito CN — primeiros 20 componentes publicados via `npx kikitocn add`.
        </p>
      ),
    },
    {
      title: "2025",
      content: (
        <p className="text-body-callout text-muted">
          Migração pra tokens semânticos próprios (patina/kinpaku) e auditoria dos 9 gates.
        </p>
      ),
    },
    {
      title: "2026",
      content: (
        <p className="text-body-callout text-muted">
          Adaptação da biblioteca Aceternity UI pro vocabulário do design system.
        </p>
      ),
    },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default — vertical event list">
        <Frame label="Timeline — status icons and connectors">
          <div className="w-full max-w-sm">
            <Timeline items={items} />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title='variant="scroll-progress" — linha desenhada em tempo real (adaptado da Aceternity UI)'>
        <Frame label="role a página pra ver a linha se desenhar" align="start">
          <div className="w-full">
            <Timeline
              variant="scroll-progress"
              items={scrollProgressItems}
              heading="Nossa jornada"
              description="Uma linha do tempo que se desenha conforme você rola."
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function StepperDemo() {
  const ctrl = useStepper(4);
  const steps = [
    { label: "Account", description: "Your email & password" },
    { label: "Profile", description: "Name & avatar" },
    { label: "Plan", description: "Choose a tier" },
    { label: "Confirm", description: "Review & submit" },
  ];
  const verticalSteps = [
    { label: "Order placed", description: "We received your order" },
    { label: "Payment", description: "Optional invoice details", optional: true },
    { label: "Shipping issue", status: "error" as const, description: "Address could not be verified" },
    { label: "Delivered", description: "Package arrives" },
  ];
  return (
    <div className="flex flex-col w-full max-w-lg">
      <ShowcaseSection title="Horizontal, clickable">
        <Frame label="Horizontal step indicator with navigation">
          <div className="flex flex-col gap-6 w-full">
            <Stepper steps={steps} activeStep={ctrl.step} onStepChange={ctrl.goTo} clickable />
            <div className="flex justify-between">
              <Button onClick={ctrl.prev} disabled={ctrl.isFirst} variant="outline" intent="neutral" size="sm">
                Back
              </Button>
              <Button onClick={ctrl.next} disabled={ctrl.isLast} intent="primary" size="sm">
                {ctrl.isLast ? "Finish" : "Next"}
              </Button>
            </div>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Vertical, with optional and error steps">
        <Frame label="Vertical orientation" align="start">
          <div className="w-full">
            <Stepper steps={verticalSteps} activeStep={1} orientation="vertical" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function CodeStepperDemo() {
  const steps = [
    { title: "Passo 1", code: "npx create-react-app my-app" },
    { title: "Passo 2", code: "cd my-app" },
    { title: "Passo 3", code: "npm start" },
    { title: "Passo 4", code: "npm run build" },
  ];
  return (
    <Frame label="Code Stepper — passos estáticos numerados com bloco de código" align="start">
      <CodeStepper steps={steps} />
    </Frame>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(0);
  return (
    <Frame label="Pagination — navigator with ellipsis, range label and edge buttons">
      <div className="flex flex-col items-center gap-4">
        <Pagination page={page} totalPages={12} onChange={setPage} totalItems={240} pageSize={20} />
        <Pagination page={page} totalPages={12} onChange={setPage} size="sm" showEdges={false} />
      </div>
    </Frame>
  );
}

function MasonryDemo() {
  const items = [
    { h: 120, bg: "var(--ks-primary-soft)", label: "Card A" },
    { h: 180, bg: "var(--ks-violet-soft)", label: "Card B" },
    { h: 100, bg: "var(--ks-success-soft)", label: "Card C" },
    { h: 160, bg: "var(--ks-warning-soft)", label: "Card D" },
    { h: 140, bg: "var(--ks-danger-soft)", label: "Card E" },
    { h: 120, bg: "var(--ks-graphite)", label: "Card F" },
  ];
  return (
    <Frame label="Masonry — CSS column-based grid with variable height items">
      <div className="flex w-full max-w-lg flex-col gap-(--spacing-xl)">
        <Masonry columns={3} gap={12}>
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-(--radius-md) flex items-center justify-center text-body-caption font-semibold text-foreground"
              style={{ height: item.h, background: item.bg }}
            >
              {item.label}
            </div>
          ))}
        </Masonry>
        <div>
          <p className="text-body-caption text-faint mb-(--spacing-sm)">
            columns responsivo: {"{ sm: 1, md: 2, lg: 4 }"}
          </p>
          <Masonry columns={{ sm: 1, md: 2, lg: 4 }} gap={12}>
            {items.map((item, i) => (
              <div
                key={i}
                className="rounded-(--radius-md) flex items-center justify-center text-body-caption font-semibold text-foreground"
                style={{ height: item.h, background: item.bg }}
              >
                {item.label}
              </div>
            ))}
          </Masonry>
        </div>
      </div>
    </Frame>
  );
}

function RichTooltipDemo() {
  const InfoIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
  return (
    <Frame label="Rich Tooltip — hover tooltip with icon, title, body and action">
      <div className="flex items-center gap-8">
        <RichTooltip
          icon={<InfoIcon />}
          title="Pro tip"
          content="Rich tooltips can contain formatted text, icons, and interactive actions."
          action={{ label: "Learn more →", onClick: () => {} }}
          placement="top"
        >
          <Button variant="outline" size="sm">
            Hover me (top)
          </Button>
        </RichTooltip>
        <RichTooltip content="A minimal tooltip with just body text and no header." placement="right">
          <Button variant="outline" size="sm">
            Hover me (right)
          </Button>
        </RichTooltip>
      </div>
    </Frame>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"right" | "left" | "bottom">("right");
  return (
    <Frame label="Drawer — slide-in panel from left/right/bottom sides">
      <div className="flex flex-wrap gap-2 justify-center">
        {(["right", "left", "bottom"] as const).map((s) => (
          <Button
            key={s}
            variant="outline"
            size="sm"
            onClick={() => {
              setSide(s);
              setOpen(true);
            }}
            className="capitalize"
          >
            Open {s}
          </Button>
        ))}
      </div>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        title="Drawer Panel"
        description="This is a slide-in drawer component."
        footer={
          <>
            <Button variant="outline" intent="neutral" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button intent="primary" size="sm" onClick={() => setOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-body-callout text-muted leading-relaxed">
          Drawer content goes here. You can put any content inside — forms, settings panels, detail views, etc.
        </p>
      </Drawer>
    </Frame>
  );
}

function AlertDialogDemo() {
  const [open, setOpen] = useState(false);
  const [intent, setIntent] = useState<"danger" | "warning" | "primary">("danger");
  return (
    <Frame label="Alert Dialog — confirmation modal with intent variants">
      <div className="flex flex-wrap gap-2 justify-center">
        {(["danger", "warning", "primary"] as const).map((i) => (
          <Button
            key={i}
            variant="outline"
            size="sm"
            onClick={() => {
              setIntent(i);
              setOpen(true);
            }}
            className="capitalize"
          >
            {i}
          </Button>
        ))}
      </div>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        intent={intent}
        title="Delete this item?"
        description="This action cannot be undone. The item will be permanently removed."
        confirmLabel="Delete"
        onConfirm={() => setOpen(false)}
      />
    </Frame>
  );
}

function ContextCardDemo() {
  return (
    <Frame label="Context Card — hover popup with placement (wrapper sobre Tooltip variant=card)">
      <div className="flex items-center gap-12">
        <ContextCard
          placement="top"
          trigger={
            // <button> em vez de <span>: precisa ser focavel nativamente pra :focus/:hover
            // revelar o popup no teclado (ver JSDoc do componente) — tabIndex num elemento
            // nao-interativo seria um erro de a11y (jsx-a11y/no-noninteractive-tabindex)
            <button
              type="button"
              className="bg-transparent border-none p-0 text-body-callout font-semibold text-patina underline decoration-dashed cursor-help"
            >
              Hover me
            </button>
          }
        >
          <div className="p-4">
            <p className="text-body-callout font-semibold text-foreground mb-1">Context Card</p>
            <p className="text-body-callout text-muted">Rich popup with any custom content.</p>
          </div>
        </ContextCard>
        <ContextCard
          placement="right"
          trigger={
            <button
              type="button"
              className="bg-transparent border-none p-0 text-body-callout font-semibold text-kinpaku underline decoration-dashed cursor-help"
            >
              Right side
            </button>
          }
        >
          <div className="p-4">
            <p className="text-body-callout text-muted">Opens to the right of the trigger element.</p>
          </div>
        </ContextCard>
        {/* achado: delay era documentado como "não implementado" quando a revelação era só
            CSS — agora que ContextCard delega pro Tooltip (openDelay/closeDelay reais), o
            prop passou a funcionar de verdade */}
        <ContextCard
          placement="bottom"
          delay={600}
          trigger={
            <button
              type="button"
              className="bg-transparent border-none p-0 text-body-callout font-semibold text-violet underline decoration-dashed cursor-help"
            >
              Slow reveal (600ms)
            </button>
          }
        >
          <div className="p-4">
            <p className="text-body-callout text-muted">delay=600 agora funciona de verdade (era no-op antes).</p>
          </div>
        </ContextCard>
      </div>
    </Frame>
  );
}

function ActivityFeedDemo() {
  const items = [
    {
      id: "1",
      title: "Alice commented on your post",
      time: "2m ago",
      intent: "primary" as const,
      avatarFallback: "Alice Johnson",
    },
    { id: "2", title: "Build #142 passed successfully", time: "15m ago", intent: "success" as const },
    { id: "3", title: "Payment of $249 received", time: "1h ago", intent: "info" as const },
    { id: "4", title: "Disk usage exceeded 90%", time: "3h ago", intent: "warning" as const },
    {
      id: "5",
      title: "Bob left the workspace",
      time: "5h ago",
      intent: "neutral" as const,
      avatarFallback: "Bob Smith",
    },
  ];
  return (
    <Frame label="Activity Feed — chronological list with intents and timestamps">
      <div className="w-full max-w-sm">
        <ActivityFeed items={items} />
      </div>
    </Frame>
  );
}

function UserCardDemo() {
  return (
    <Frame label="User Card — profile card with cover, bio, stats and follow">
      <div className="flex flex-wrap gap-4 justify-center">
        <UserCard
          name="Jane Doe"
          username="janedoe"
          bio="Product designer & coffee enthusiast. Building things at Acme Corp."
          stats={[
            { label: "Posts", value: "142" },
            { label: "Followers", value: "3.4K" },
            { label: "Following", value: "218" },
          ]}
          badge="Pro"
          onFollow={() => {}}
        />
        <UserCard
          name="Alex Kim"
          coverColor="linear-gradient(135deg,#667eea,#764ba2)"
          stats={[
            { label: "Repos", value: "48" },
            { label: "Stars", value: "1.2K" },
          ]}
        />
      </div>
    </Frame>
  );
}

function TestimonyCardDemo() {
  return (
    <Frame label="Card de depoimento único — hover troca a ordem (mensagem sobe)">
      <TestimonyCard
        avatar="https://i.pravatar.cc/80?img=32"
        name="Marina Costa"
        position="Head of Design, Kikito"
        message="O design system deixou nosso time 3x mais rápido pra entregar telas novas sem perder consistência."
      />
    </Frame>
  );
}

function NotificationCardDemo() {
  const BellIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
  return (
    <Frame label="Card persistente de notificação — item de feed/lista">
      <div className="flex flex-col gap-3">
        <NotificationCard title="Novo comentário" icon={<BellIcon />} unread>
          Marina comentou no componente Card Hover Effect.
        </NotificationCard>
        <NotificationCard title="Deploy concluído" intent="success" date={new Date(Date.now() - 3600_000)}>
          A build de produção foi publicada com sucesso.
        </NotificationCard>
      </div>
    </Frame>
  );
}

function StatusPageDemo() {
  const groups = [
    {
      group: "Core Services",
      services: [
        { name: "API Gateway", status: "operational" as const },
        { name: "Auth Service", status: "operational" as const, description: "v2.1.4" },
        { name: "Database", status: "degraded" as const, description: "Elevated latency" },
      ],
    },
    {
      group: "Infrastructure",
      services: [
        { name: "CDN", status: "operational" as const },
        { name: "Email Delivery", status: "maintenance" as const, description: "Scheduled until 4 PM" },
      ],
    },
  ];
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Status Page — service health grid with grouped sections">
        <div className="w-full max-w-xl">
          <StatusPage groups={groups} overallStatus="degraded" lastUpdated={new Date()} />
        </div>
      </Frame>
      {/* overallStatus omitido: calcula sozinho o pior status entre os serviços
          (recém-implementado — registry já anunciava isso, mas nunca existia) */}
      <Frame label="overallStatus omitido — calculado sozinho (pior status = 'degraded')">
        <div className="w-full max-w-xl">
          <StatusPage groups={groups} lastUpdated={new Date()} />
        </div>
      </Frame>
    </div>
  );
}

function StatusBadgeDemo() {
  const statuses = ["online", "offline", "busy", "away", "idle"] as const;
  return (
    <Frame label="Status Badge — colored presence dot with optional pulse and label">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-6">
          {statuses.map((s) => (
            <StatusBadge key={s} status={s} showLabel size="md" />
          ))}
        </div>
        <div className="flex items-center gap-6">
          <StatusBadge status="online" showLabel pulse size="lg" />
          <StatusBadge status="busy" showLabel size="lg" />
          <StatusBadge status="away" showLabel size="sm" />
        </div>
        <div className="flex items-center gap-6">
          {statuses.map((s) => (
            <StatusBadge key={s} status={s} size="md" />
          ))}
        </div>
      </div>
    </Frame>
  );
}

function TagDemo() {
  const [removed, setRemoved] = useState(false);
  const [clicks, setClicks] = useState(0);
  return (
    <Frame label="Tag — intent colors, appearance variants, removable">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Tag intent="primary">Primary</Tag>
          <Tag intent="success">Success</Tag>
          <Tag intent="warning">Warning</Tag>
          <Tag intent="danger">Danger</Tag>
          <Tag intent="info">Info</Tag>
          <Tag intent="neutral">Neutral</Tag>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Tag intent="primary" appearance="solid">
            Solid
          </Tag>
          <Tag intent="primary" appearance="outline">
            Outline
          </Tag>
          <Tag intent="primary" appearance="soft">
            Soft
          </Tag>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Tag size="sm">Small</Tag>
          <Tag size="md">Medium</Tag>
          <Tag size="lg">Large</Tag>
          <Tag intent="primary" icon={<span>★</span>}>
            With icon
          </Tag>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {!removed && (
            <Tag intent="info" removable onRemove={() => setRemoved(true)}>
              Removable
            </Tag>
          )}
          {removed && <span className="text-body-callout text-faint">removida</span>}
          <Tag intent="success" onClick={() => setClicks((c) => c + 1)}>
            Clickable ({clicks})
          </Tag>
          {/* achado real: onClick + removable ao mesmo tempo gerava <button> aninhado em
              <button> (HTML inválido) — este caso exercita o fix (Root virou span+role=button) */}
          <Tag intent="warning" onClick={() => setClicks((c) => c + 1)} removable onRemove={() => {}}>
            Clickable + removable
          </Tag>
        </div>
      </div>
    </Frame>
  );
}

function TagInputDemo() {
  const [tags, setTags] = useState(["design", "react"]);
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Type + Enter/comma to add, Backspace to remove last">
        <div className="w-80">
          <TagInput value={tags} onChange={setTags} placeholder="Add tag…" />
        </div>
      </Frame>
      <Frame label="Max 3 tags + disabled">
        <div className="flex flex-col gap-4 w-80">
          <TagInput defaultValue={["one", "two"]} max={3} placeholder="Add tag (max 3)…" />
          <TagInput defaultValue={["locked"]} disabled placeholder="Disabled tag input" />
        </div>
      </Frame>
    </div>
  );
}

function InlineEditDemo() {
  const [title, setTitle] = useState("Project Alpha");
  const [note, setNote] = useState("Click to add a longer description here…");
  return (
    <div className="flex flex-col gap-6 items-start">
      <Frame label="Single line — click to edit, Enter confirms, Esc cancels">
        <InlineEdit value={title} onConfirm={setTitle} />
      </Frame>
      <Frame label="Multiline — Cmd/Ctrl+Enter confirms">
        <InlineEdit value={note} onConfirm={setNote} multiline />
      </Frame>
      <Frame label="Empty (placeholder) + disabled">
        <div className="flex flex-col gap-2">
          <InlineEdit value="" onConfirm={() => {}} placeholder="Add a name…" />
          <InlineEdit value="Locked value" onConfirm={() => {}} disabled />
        </div>
      </Frame>
    </div>
  );
}

function SplitButtonDemo() {
  const options = [
    { label: "Duplicate", onClick: () => {} },
    { label: "Export", onClick: () => {} },
    { label: "Archive", onClick: () => {}, disabled: true },
  ];
  return (
    <div className="flex flex-col gap-6">
      <Frame label="Intents">
        <div className="flex flex-wrap gap-4">
          <SplitButton label="Save" onClick={() => {}} options={options} intent="primary" />
          <SplitButton label="Save" onClick={() => {}} options={options} intent="secondary" />
          <SplitButton label="Save" onClick={() => {}} options={options} intent="success" />
          <SplitButton label="Delete" onClick={() => {}} options={options} intent="danger" />
          <SplitButton label="More" onClick={() => {}} options={options} intent="neutral" />
        </div>
      </Frame>
      <Frame label="Sizes + disabled">
        <div className="flex flex-wrap items-center gap-4">
          <SplitButton label="Small" onClick={() => {}} options={options} size="sm" />
          <SplitButton label="Large" onClick={() => {}} options={options} size="lg" />
          <SplitButton label="Disabled" onClick={() => {}} options={options} disabled />
        </div>
      </Frame>
    </div>
  );
}

function InputGroupDemo() {
  const DollarIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
  return (
    <div className="flex flex-col gap-6 w-80">
      <Frame label="Text prefix + suffix">
        <InputGroup prefix="https://" suffix=".com">
          <input type="text" defaultValue="kikito" aria-label="Domain" />
        </InputGroup>
      </Frame>
      <Frame label="Icon prefix">
        <InputGroup prefix={<DollarIcon />}>
          <input type="number" placeholder="0.00" aria-label="Amount" />
        </InputGroup>
      </Frame>
      <Frame label="Invalid + disabled">
        <div className="flex flex-col gap-3">
          <InputGroup suffix="@company.com" invalid>
            <input type="text" defaultValue="user" aria-label="Username" aria-invalid />
          </InputGroup>
          <InputGroup prefix="$" disabled>
            <input type="text" defaultValue="100" aria-label="Amount" disabled />
          </InputGroup>
        </div>
      </Frame>
    </div>
  );
}

function PingDemo() {
  return (
    <Frame label="Ping — animated status dot with intent colors">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-6">
          <Ping intent="primary" />
          <Ping intent="success" />
          <Ping intent="warning" />
          <Ping intent="danger" />
          <Ping intent="info" />
          <Ping intent="neutral" animate={false} />
        </div>
        <div className="flex items-center gap-6">
          <Ping intent="success" size="lg">
            <div className="w-10 h-10 rounded-(--radius-md) bg-raised border border-rule" />
          </Ping>
          <Ping intent="danger" size="sm">
            <div className="w-10 h-10 rounded-(--radius-md) bg-raised border border-rule" />
          </Ping>
          <Ping intent="success" label="Online" size="lg">
            <div className="w-10 h-10 rounded-(--radius-md) bg-raised border border-rule" />
          </Ping>
        </div>
      </div>
    </Frame>
  );
}

function RatingDemo() {
  const [val, setVal] = useState(3.5);
  const [hearts, setHearts] = useState(4);
  return (
    <Frame label="Rating — star rating with half-star, custom icons, label, showValue">
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <Rating label="Sua avaliação" value={val} onChange={setVal} size="lg" allowHalf showValue />
          <p className="text-body-callout text-muted">
            Value: <code className="text-patina">{val}</code>
          </p>
        </div>
        <Rating
          label="Nível de amor"
          value={hearts}
          onChange={setHearts}
          icon="♥"
          emptyIcon="♡"
          max={6}
          size="lg"
          showValue
        />
        <div className="flex items-center gap-6">
          <Rating value={4} readOnly size="sm" />
          <Rating value={3} readOnly size="md" />
          <Rating value={5} readOnly size="lg" />
        </div>
        <div className="flex items-center gap-6">
          <Rating value={2} readOnly size="sm" icon="★" emptyIcon="☆" />
          <Rating value={3} readOnly size="md" icon="★" emptyIcon="☆" />
        </div>
      </div>
    </Frame>
  );
}

function ScrollAreaDemo() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <Frame label="Scroll Area — thin custom scrollbar with webkit/firefox styling">
        <div className="flex gap-6">
          <div className="w-48 border border-rule rounded-(--radius-md)">
            <ScrollArea maxHeight={200}>
              {Array.from({ length: 20 }, (_, i) => (
                <div key={i} className="px-4 py-2 text-body-callout text-muted border-b border-rule last:border-0">
                  Item {i + 1}
                </div>
              ))}
            </ScrollArea>
          </div>
          <div className="border border-rule rounded-(--radius-md)">
            <ScrollArea orientation="horizontal" maxWidth={240}>
              <div className="flex gap-3 p-4" style={{ width: 640 }}>
                {Array.from({ length: 10 }, (_, i) => (
                  <div
                    key={i}
                    className="w-16 h-16 rounded-(--radius-md) bg-graphite shrink-0 flex items-center justify-center text-body-caption font-semibold text-muted"
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </Frame>

      <Frame label='fadeEdges — mask-image nas bordas (efeito "vanish")'>
        <div className="flex gap-6">
          <div className="w-48 border border-rule rounded-(--radius-md)">
            <ScrollArea maxHeight={160} fadeEdges>
              {Array.from({ length: 20 }, (_, i) => (
                <div key={i} className="px-4 py-2 text-body-callout text-muted border-b border-rule last:border-0">
                  Item {i + 1}
                </div>
              ))}
            </ScrollArea>
          </div>
          <div className="border border-rule rounded-(--radius-md)">
            <ScrollArea orientation="horizontal" maxWidth={240} fadeEdges>
              <div className="flex gap-3 p-4" style={{ width: 640 }}>
                {Array.from({ length: 10 }, (_, i) => (
                  <div
                    key={i}
                    className="w-16 h-16 rounded-(--radius-md) bg-graphite shrink-0 flex items-center justify-center text-body-caption font-semibold text-muted"
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </Frame>
    </div>
  );
}

function VirtualListDemo() {
  const items = Array.from({ length: 1000 }, (_, i) => ({
    id: i,
    label: `Row ${i + 1}`,
    desc: `Description for row ${i + 1}`,
  }));
  return (
    <div className="flex flex-col w-full max-w-xs">
      <ShowcaseSection title="1000 rows, itemHeight 56">
        <Frame label="Virtual List — windowed renderer for 1000+ rows" align="start">
          <div className="w-full border border-rule rounded-(--radius-lg) overflow-hidden">
            <VirtualList
              items={items}
              itemHeight={56}
              height={280}
              ariaLabel="Row list"
              renderItem={(item) => (
                <div className="flex flex-col justify-center px-4 py-2 border-b border-rule h-full">
                  <span className="text-body-callout font-semibold text-foreground">{item.label}</span>
                  <span className="text-body-caption text-faint">{item.desc}</span>
                </div>
              )}
            />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Compact rows, itemHeight 32">
        <Frame label="Denser row height, no overscan" align="start">
          <div className="w-full border border-rule rounded-(--radius-lg) overflow-hidden">
            <VirtualList
              items={items}
              itemHeight={32}
              height={160}
              overscan={0}
              ariaLabel="Compact row list"
              renderItem={(item) => (
                <div className="flex items-center px-3 border-b border-rule h-full text-body-caption text-foreground">
                  {item.label}
                </div>
              )}
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

/* ── Batch 9 demos ── */

function BannerDemo() {
  return (
    <div className="flex flex-col gap-4 w-full max-w-xl">
      {(["info", "success", "warning", "danger", "neutral"] as const).map((intent) => (
        <Banner key={intent} intent={intent} dismissible>
          {intent.charAt(0).toUpperCase() + intent.slice(1)} banner message — something important to note.
        </Banner>
      ))}
      <Banner
        intent="info"
        icon={<span>🚀</span>}
        action={
          <Button variant="link" size="xs" className="ml-auto shrink-0">
            Learn more
          </Button>
        }
      >
        Banner with custom icon and action button.
      </Banner>
    </div>
  );
}

function FloatingGrowingBannerDemo() {
  return (
    <Frame label="Floating Growing Banner — hover ou foque pra expandir o campo de e-mail" align="start">
      <FloatingGrowingBanner onSubmit={(email) => console.log("subscribed:", email)} />
    </Frame>
  );
}

function CalloutDemo() {
  const [closed, setClosed] = useState(false);
  return (
    <div className="flex flex-col gap-6 w-full max-w-xl">
      <div className="flex flex-col gap-3">
        <p className="text-body-caption font-semibold text-faint uppercase tracking-[0.08em]">Soft (default)</p>
        {(["info", "success", "warning", "danger"] as const).map((intent) => (
          <Callout
            key={intent}
            intent={intent}
            title={intent.charAt(0).toUpperCase() + intent.slice(1)}
            appearance="soft"
          >
            This is a {intent} callout with soft appearance.
          </Callout>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-body-caption font-semibold text-faint uppercase tracking-[0.08em]">Outline</p>
        <Callout intent="warning" title="Heads up" appearance="outline">
          Review your changes before submitting. This action may affect other users.
        </Callout>
        <Callout intent="danger" title="Action required" appearance="solid">
          Your subscription expires in 3 days. Upgrade to keep access.
        </Callout>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-body-caption font-semibold text-faint uppercase tracking-[0.08em]">Closable · with action</p>
        {closed ? (
          <button
            type="button"
            className="text-body-callout text-patina underline self-start"
            onClick={() => setClosed(false)}
          >
            Show callout again
          </button>
        ) : (
          <Callout
            intent="info"
            title="New feature available"
            onClose={() => setClosed(true)}
            action={
              <Button size="sm" variant="outline">
                Learn more
              </Button>
            }
          >
            Try the new dashboard layout in settings.
          </Callout>
        )}
      </div>
    </div>
  );
}

function ChecklistDemo() {
  const initial = [
    { id: "1", label: "Design tokens defined", checked: true, description: "Colors, spacing, typography" },
    { id: "2", label: "Component library setup", checked: true, description: "Tailwind v4 + CSS vars" },
    { id: "3", label: "Dark mode configured", checked: false, description: ".dark class on html element" },
    { id: "4", label: "Accessibility audit", checked: false, description: "ARIA + keyboard navigation" },
    { id: "5", label: "Performance review", checked: false },
  ];
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm">
      <Frame label="Default — progress + strikethrough">
        <Checklist items={initial} showProgress strikethrough />
      </Frame>
      <Frame label="Success intent">
        <Checklist items={initial.slice(0, 3)} showProgress intent="success" />
      </Frame>
    </div>
  );
}

function BreadcrumbDemo() {
  const HomeIcon = () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </svg>
  );
  const items = [
    { label: "Home", href: "#" },
    { label: "Library", href: "#" },
    { label: "Components", href: "#" },
    { label: "Breadcrumb" },
  ];
  const itemsWithIcon = [
    { label: "Home", href: "#", icon: <HomeIcon /> },
    { label: "Library", href: "#" },
    { label: "Breadcrumb" },
  ];
  return (
    <div className="flex flex-col gap-6 w-full max-w-xl">
      <Frame label="Default (md)">
        <Breadcrumb items={items} />
      </Frame>
      <Frame label="Collapsed (maxItems=3)">
        <Breadcrumb items={items} maxItems={3} />
      </Frame>
      <Frame label="Small + custom separator">
        <Breadcrumb items={items} size="sm" separator={<span className="text-faint">/</span>} />
      </Frame>
      <Frame label="With icon">
        <Breadcrumb items={itemsWithIcon} />
      </Frame>
    </div>
  );
}

function CopyButtonDemo() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-lg">
      <Frame label="Variants">
        <div className="flex flex-wrap gap-4 justify-center">
          <CopyButton text="Copy this!" label="Copy" variant="outline" />
          <CopyButton text="npm install kikito-cn" label="npm install" variant="ghost" />
          <CopyButton text="Solid button" label="Copy code" variant="solid" />
        </div>
      </Frame>
      <Frame label="Sizes">
        <div className="flex items-center gap-4 justify-center">
          <CopyButton text="sm" size="sm" />
          <CopyButton text="md (default)" size="md" />
          <CopyButton text="lg" size="lg" />
        </div>
      </Frame>
    </div>
  );
}

function GaugeDemo() {
  return (
    <Frame label="Sizes + intents">
      <div className="flex flex-wrap gap-8 justify-center items-end">
        <Gauge value={72} intent="primary" size="lg" label="CPU" showValue />
        <Gauge value={45} intent="success" size="md" label="Memory" showValue />
        <Gauge value={88} intent="warning" size="md" label="Disk" showValue />
        <Gauge value={23} intent="danger" size="sm" label="Net" showValue />
        <Gauge value={60} intent="default" size="sm" label="I/O" showValue />
      </div>
    </Frame>
  );
}

function SkillBarDemo() {
  const skills = [
    { label: "TypeScript", value: 92, intent: "primary" as const, sublabel: "Expert" },
    { label: "React", value: 88, intent: "success" as const, sublabel: "Expert" },
    { label: "CSS", value: 80, intent: "secondary" as const },
    { label: "Node.js", value: 70, intent: "primary" as const },
    { label: "Python", value: 55, intent: "warning" as const, sublabel: "Intermediate" },
    { label: "Rust", value: 30, intent: "danger" as const, sublabel: "Learning" },
  ];
  return (
    <Frame label="Skills with animated entry + values">
      <div className="w-full max-w-md">
        <SkillBar skills={skills} animate showValues />
      </div>
    </Frame>
  );
}

function TableOfContentsDemo() {
  const [active, setActive] = useState("intro");
  const items = [
    { id: "intro", label: "Introduction", level: 1 as const },
    { id: "install", label: "Installation", level: 1 as const },
    { id: "config", label: "Configuration", level: 1 as const },
    { id: "tokens", label: "Design Tokens", level: 2 as const },
    { id: "colors", label: "Colors", level: 3 as const },
    { id: "typography", label: "Typography", level: 3 as const },
    { id: "usage", label: "Usage", level: 1 as const },
    { id: "api", label: "API Reference", level: 1 as const },
  ];
  return (
    <Frame label="TOC with active tracking (click to select)">
      <div className="flex gap-6 w-full max-w-lg">
        <div className="w-56 shrink-0">
          <TableOfContents items={items} title="On this page" activeId={active} onItemClick={setActive} />
        </div>
        <div className="flex-1 text-body-callout text-muted leading-relaxed">
          Click an item in the TOC to set it as active. In real use, IntersectionObserver drives the active ID as you
          scroll.
        </div>
      </div>
    </Frame>
  );
}

function ModulInspiredTocDemo() {
  return (
    <Frame label="Escaneia headings via DOM (id do container) + barra ativa animada">
      <div className="flex gap-6 w-full max-w-lg">
        <div className="w-48 shrink-0">
          <ModulInspiredToc idOfParentContainer="modul-inspired-toc-demo-content" />
        </div>
        <div
          id="modul-inspired-toc-demo-content"
          className="flex-1 max-h-56 overflow-y-auto pr-2 text-body-callout text-muted leading-relaxed space-y-3"
        >
          <h2 className="heading-05 text-foreground">Introduction</h2>
          <p>Role a área ao lado — o TOC escaneia os headings deste container automaticamente.</p>
          <h2 className="heading-05 text-foreground">Installation</h2>
          <p>npx kikitocn add modul-inspired-toc</p>
          <h3 className="body-title text-foreground">Peer deps</h3>
          <p>@/lib/motion, motion, skeleton</p>
          <h2 className="heading-05 text-foreground">Usage</h2>
          <p>Envolva o conteúdo com um id e passe idOfParentContainer.</p>
        </div>
      </div>
    </Frame>
  );
}

function WordCounterDemo() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-lg">
      <Frame label="Uncontrolled — word + char limit">
        <WordCounter
          label="Project description"
          placeholder="Describe your project…"
          maxWords={50}
          maxChars={300}
          showSentences
          showReadTime
          rows={4}
          className="w-full"
        />
      </Frame>
      <Frame label="No limit — sentence and read-time only">
        <WordCounter
          label="Notes"
          placeholder="Write your notes…"
          showSentences
          showReadTime
          rows={3}
          className="w-full"
        />
      </Frame>
    </div>
  );
}

function AnimatedListDemo() {
  const directions = ["up", "down", "left", "right", "fade"] as const;
  const [dir, setDir] = useState<(typeof directions)[number]>("up");
  const [key, setKey] = useState(0);

  return (
    <Frame label="Staggered list entry — pick a direction">
      <div className="flex flex-col gap-6 w-full max-w-md">
        <div className="flex gap-2 flex-wrap justify-center">
          {directions.map((d) => (
            <Button
              key={d}
              onClick={() => {
                setDir(d);
                setKey((k) => k + 1);
              }}
              variant={d === dir ? "solid" : "outline"}
              intent={d === dir ? "primary" : "neutral"}
              size="xs"
            >
              {d}
            </Button>
          ))}
        </div>
        <AnimatedList key={key} direction={dir} staggerMs={80} animationMs={320}>
          {["Design System", "Token Bridge", "Dark Mode", "Accessibility", "SSG Routes"].map((item) => (
            <div
              key={item}
              className="px-4 py-2.5 rounded-(--radius-sm) bg-raised border border-rule text-body-callout text-foreground"
            >
              {item}
            </div>
          ))}
        </AnimatedList>
      </div>
    </Frame>
  );
}

function LabelDemo() {
  return (
    <Frame label="Label — Tier 0 Primitive">
      <div className="flex flex-col gap-6 w-full max-w-sm">
        <Label>Default Label</Label>
        <Label required>Required Field</Label>
        <Label optional>Optional Field</Label>
        <Label size="sm">Small Label</Label>
        <Label size="lg">Large Label</Label>
        <Label hint="This field accepts your full legal name.">With Hint</Label>
        <Label disabled>Disabled Label</Label>
      </div>
    </Frame>
  );
}

function InputDemo() {
  const [val, setVal] = React.useState("");
  const SearchIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
  const EyeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Outline (default)" align="start">
          <div className="w-full max-w-sm">
            <Input label="Outline" placeholder="Type something…" variant="outline" />
          </div>
        </Frame>
        <Frame label="Filled" align="start">
          <div className="w-full max-w-sm">
            <Input label="Filled" placeholder="Type something…" variant="filled" />
          </div>
        </Frame>
        <Frame label="Flushed (ghost)" align="start">
          <div className="w-full max-w-sm">
            <Input label="Flushed" placeholder="Type something…" variant="flushed" />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Sizes">
        <Frame label="SM · MD · LG" align="start">
          <div className="w-full max-w-sm flex flex-col gap-4">
            <Input label="Small" size="sm" placeholder="Small input" />
            <Input label="Medium" size="md" placeholder="Medium input" />
            <Input label="Large" size="lg" placeholder="Large input" />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Status States">
        <Frame label="Error" align="start">
          <div className="w-full max-w-sm">
            <Input label="Email" status="error" error="This field is required." defaultValue="bad value" />
          </div>
        </Frame>
        <Frame label="Success" align="start">
          <div className="w-full max-w-sm">
            <Input label="Email" status="success" hint="Looks good!" defaultValue="valid@email.com" />
          </div>
        </Frame>
        <Frame label="Warning" align="start">
          <div className="w-full max-w-sm">
            <Input label="Password" status="warning" hint="Password strength: weak." />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Icons">
        <Frame label="Icon left" align="start">
          <div className="w-full max-w-sm">
            <Input label="Search" iconLeft={<SearchIcon />} placeholder="Search…" />
          </div>
        </Frame>
        <Frame label="Icon right" align="start">
          <div className="w-full max-w-sm">
            <Input label="Password" iconRight={<EyeIcon />} type="password" placeholder="••••••••" />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Prefix / Suffix">
        <Frame label="Prefix" align="start">
          <div className="w-full max-w-sm">
            <Input label="URL" prefix="https://" placeholder="example.com" />
          </div>
        </Frame>
        <Frame label="Suffix" align="start">
          <div className="w-full max-w-sm">
            <Input label="Domain" suffix=".com" placeholder="mysite" />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Character Count">
        <Frame label="showCount (paridade com Textarea.showCount)" align="start">
          <div className="w-full max-w-sm">
            <Input
              label="Bio"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              maxLength={50}
              placeholder="Max 50 chars"
              showCount
            />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="States">
        <Frame label="Disabled" align="start">
          <div className="w-full max-w-sm">
            <Input label="Read-only field" disabled defaultValue="Cannot edit this" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function BadgeDemo() {
  const [dismissed, setDismissed] = React.useState<string[]>([]);
  const CheckIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
  const XIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Solid (default)">
          <div className="flex flex-wrap gap-2">
            {(["primary", "secondary", "danger", "success", "warning", "info", "neutral"] as const).map((i) => (
              <Badge key={i} variant="solid" intent={i}>
                {i}
              </Badge>
            ))}
          </div>
        </Frame>
        <Frame label="Outline">
          <div className="flex flex-wrap gap-2">
            {(["primary", "secondary", "danger", "success", "warning", "info", "neutral"] as const).map((i) => (
              <Badge key={i} variant="outline" intent={i}>
                {i}
              </Badge>
            ))}
          </div>
        </Frame>
        <Frame label="Soft">
          <div className="flex flex-wrap gap-2">
            {(["primary", "secondary", "danger", "success", "warning", "info", "neutral"] as const).map((i) => (
              <Badge key={i} variant="soft" intent={i}>
                {i}
              </Badge>
            ))}
          </div>
        </Frame>
        <Frame label="Dot">
          <div className="flex flex-wrap gap-2">
            {(["primary", "secondary", "danger", "success", "warning", "info", "neutral"] as const).map((i) => (
              <Badge key={i} variant="dot" intent={i}>
                {i}
              </Badge>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Sizes">
        <Frame label="SM · MD · LG">
          <div className="flex flex-wrap items-center gap-3">
            <Badge size="sm">Small</Badge>
            <Badge size="md">Medium</Badge>
            <Badge size="lg">Large</Badge>
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Rounded">
        <Frame label="Radius options">
          <div className="flex flex-wrap items-center gap-2">
            <Badge rounded="none">None</Badge>
            <Badge rounded="sm">SM</Badge>
            <Badge rounded="md">MD</Badge>
            <Badge rounded="lg">LG</Badge>
            <Badge rounded="full">Full</Badge>
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Dismissible">
        <Frame label="Click × to dismiss">
          <div className="flex flex-wrap gap-2 items-center">
            {(["primary", "secondary", "danger", "success", "warning", "info"] as const).map((i) =>
              dismissed.includes(i) ? null : (
                <Badge key={i} intent={i} onDismiss={() => setDismissed((p) => [...p, i])}>
                  {i}
                </Badge>
              )
            )}
            {dismissed.length > 0 && (
              <Button variant="link" size="xs" intent="neutral" onClick={() => setDismissed([])}>
                Reset
              </Button>
            )}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Animated status">
        <Frame label="animated — glow ambiente + ícone pop-in + rótulo letra-por-letra">
          <div className="flex flex-wrap gap-2 items-center">
            <Badge intent="success" animated iconLeft={<CheckIcon />}>
              Success
            </Badge>
            <Badge intent="danger" animated iconLeft={<XIcon />}>
              Failed
            </Badge>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function AdvancedBadgesDemo() {
  return (
    <div className="flex flex-col gap-6">
      <ShowcaseSection title="Sem contorno">
        <Frame label="color × rounded=lg">
          <div className="flex flex-wrap gap-3">
            {(
              ["primary", "secondary", "violet", "rose", "danger", "success", "warning", "info", "neutral"] as const
            ).map((c) => (
              <AdvancedBadges key={c} color={c} rounded="lg">
                {c}
              </AdvancedBadges>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Com contorno, rounded=full">
        <Frame label="border × rounded=full">
          <div className="flex flex-wrap gap-3">
            {(
              ["primary", "secondary", "violet", "rose", "danger", "success", "warning", "info", "neutral"] as const
            ).map((c) => (
              <AdvancedBadges key={c} color={c} rounded="full" border>
                {c}
              </AdvancedBadges>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ClerkBadgeDemo() {
  return (
    <Frame label="Clerk Badge — moldura tracejada nos 4 lados">
      <ClerkBadge />
    </Frame>
  );
}

function ModernSimpleBadgesDemo() {
  return (
    <Frame label="Modern Simple Badges — fundo tintado translúcido por cor">
      <div className="flex flex-wrap gap-2">
        {(["primary", "secondary", "violet", "rose", "danger", "success", "warning", "info", "neutral"] as const).map(
          (c) => (
            <ModernSimpleBadges key={c} color={c}>
              {c} badge
            </ModernSimpleBadges>
          )
        )}
      </div>
    </Frame>
  );
}

function ButtonDemo() {
  const PlusIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
  const XIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
  const SearchIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
  const ArrowRightIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );

  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Solid (default)">
          <div className="flex flex-wrap gap-3">
            <Button variant="solid">Solid</Button>
            <Button variant="solid" intent="secondary">
              Secondary
            </Button>
            <Button variant="solid" intent="danger">
              Danger
            </Button>
          </div>
        </Frame>
        <Frame label="Outline">
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">Outline</Button>
            <Button variant="outline" intent="secondary">
              Secondary
            </Button>
            <Button variant="outline" intent="danger">
              Danger
            </Button>
          </div>
        </Frame>
        <Frame label="Ghost">
          <div className="flex flex-wrap gap-3">
            <Button variant="ghost">Ghost</Button>
            <Button variant="ghost" intent="secondary">
              Secondary
            </Button>
            <Button variant="ghost" intent="danger">
              Danger
            </Button>
          </div>
        </Frame>
        <Frame label="Soft">
          <div className="flex flex-wrap gap-3">
            <Button variant="soft">Soft</Button>
            <Button variant="soft" intent="secondary">
              Secondary
            </Button>
            <Button variant="soft" intent="success">
              Success
            </Button>
          </div>
        </Frame>
        <Frame label="Dashed">
          <div className="flex flex-wrap gap-3">
            <Button variant="dashed">Dashed</Button>
            <Button variant="dashed" intent="warning">
              Warning
            </Button>
            <Button variant="dashed" intent="info">
              Info
            </Button>
          </div>
        </Frame>
        <Frame label="Link">
          <div className="flex flex-wrap gap-3">
            <Button variant="link">Link</Button>
            <Button variant="link" intent="danger">
              Danger link
            </Button>
            <Button variant="link" intent="neutral">
              Neutral link
            </Button>
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Sizes">
        <Frame label="XS → XL (solid)">
          <div className="flex flex-wrap items-center gap-3">
            <Button size="xs">XS</Button>
            <Button size="sm">SM</Button>
            <Button size="md">MD</Button>
            <Button size="lg">LG</Button>
            <Button size="xl">XL</Button>
          </div>
        </Frame>
        <Frame label="Icon-only sizes">
          <div className="flex flex-wrap items-center gap-3">
            <Button size="xs" iconOnly iconLeft={<PlusIcon />} />
            <Button size="sm" iconOnly iconLeft={<PlusIcon />} />
            <Button size="md" iconOnly iconLeft={<PlusIcon />} />
            <Button size="lg" iconOnly iconLeft={<PlusIcon />} />
            <Button size="xl" iconOnly iconLeft={<PlusIcon />} />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Intents">
        <Frame label="All intents — solid">
          <div className="flex flex-wrap gap-3">
            <Button intent="primary">Primary</Button>
            <Button intent="secondary">Secondary</Button>
            <Button intent="danger">Danger</Button>
            <Button intent="success">Success</Button>
            <Button intent="warning">Warning</Button>
            <Button intent="info">Info</Button>
            <Button intent="neutral" variant="outline">
              Neutral
            </Button>
          </div>
        </Frame>
        <Frame label="All intents — outline">
          <div className="flex flex-wrap gap-3">
            {(["primary", "secondary", "danger", "success", "warning", "info", "neutral"] as const).map((i) => (
              <Button key={i} intent={i} variant="outline" className="capitalize">
                {i}
              </Button>
            ))}
          </div>
        </Frame>
        <Frame label="All intents — soft">
          <div className="flex flex-wrap gap-3">
            {(["primary", "secondary", "danger", "success", "warning", "info"] as const).map((i) => (
              <Button key={i} intent={i} variant="soft" className="capitalize">
                {i}
              </Button>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Icons">
        <Frame label="Icon left">
          <div className="flex flex-wrap gap-3">
            <Button iconLeft={<PlusIcon />}>Add Item</Button>
            <Button iconLeft={<SearchIcon />} variant="outline">
              Search
            </Button>
          </div>
        </Frame>
        <Frame label="Icon right">
          <div className="flex flex-wrap gap-3">
            <Button iconRight={<XIcon />} variant="outline" intent="danger">
              Delete
            </Button>
            <Button iconRight={<SearchIcon />} intent="secondary">
              Find
            </Button>
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Rounded">
        <Frame label="Radius progression — none → full">
          <div className="flex flex-wrap items-end gap-6">
            {(
              [
                { key: "none", label: "None", px: "0px" },
                { key: "sm", label: "SM", px: "6px" },
                { key: "md", label: "MD", px: "8px" },
                { key: "lg", label: "LG", px: "14px" },
                { key: "xl", label: "XL", px: "20px" },
                { key: "full", label: "Full", px: "9999px" },
              ] as const
            ).map(({ key, label, px }) => (
              <div key={key} className="flex flex-col items-center gap-2">
                <Button size="lg" rounded={key} className="w-28">
                  {label}
                </Button>
                <span className="text-body-caption text-faint font-mono">{px}</span>
              </div>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Loading States">
        <Frame label="Loading — spinner beside text (default, keeps label)">
          <div className="flex flex-wrap gap-3">
            <Button loading>Salvando…</Button>
            <Button loading variant="outline">
              Saving
            </Button>
            <Button loading loadingText="Enviando…" intent="secondary">
              Upload
            </Button>
          </div>
        </Frame>
        <Frame label="Loading — replace mode (spinner only, preserves width)">
          <div className="flex flex-wrap gap-3">
            <Button loading loadingPosition="replace">
              Salvar
            </Button>
            <Button loading loadingPosition="replace" variant="outline" intent="secondary">
              Enviar
            </Button>
          </div>
        </Frame>
        <Frame label="Success / Error — animated check & X (auto from async onClick)">
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => new Promise((r) => setTimeout(r, 1400))} successText="Salvo!">
              Save (auto success)
            </Button>
            <Button intent="danger" onClick={() => new Promise((_, rej) => setTimeout(rej, 1400))} errorText="Falhou!">
              Delete (auto error)
            </Button>
            <Button
              variant="soft"
              intent="secondary"
              onClick={() => new Promise((r) => setTimeout(r, 1400))}
              successText="Pronto"
            >
              Baixar
            </Button>
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="States">
        <Frame label="Disabled">
          <div className="flex flex-wrap gap-3">
            <Button disabled>Disabled solid</Button>
            <Button disabled variant="outline">
              Disabled outline
            </Button>
            <Button disabled variant="ghost">
              Disabled ghost
            </Button>
          </div>
        </Frame>
        <Frame label="Full width">
          <div className="w-full max-w-xs">
            <Button fullWidth>Full Width Button</Button>
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Effects">
        <Frame label='effect="lift" — rises on hover (CSS-only)'>
          <div className="flex flex-wrap gap-3">
            <Button effect="lift">Lift on hover</Button>
            <Button effect="lift" variant="outline" intent="secondary">
              Lift outline
            </Button>
          </div>
        </Frame>
        <Frame label='effect="reveal" — iconRight slides in on hover'>
          <div className="flex flex-wrap gap-3">
            <Button effect="reveal" iconRight={<ArrowRightIcon />}>
              Learn more
            </Button>
          </div>
        </Frame>
        <Frame label='effect="radial-fill" — glow expands from the cursor position'>
          <div className="flex flex-wrap gap-3">
            <Button effect="radial-fill" variant="outline">
              Hover anywhere
            </Button>
          </div>
        </Frame>
        <Frame label='effect="shine" — light sweep on hover'>
          <div className="flex flex-wrap gap-3">
            <Button effect="shine">Shine on hover</Button>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

/* ── New component demos ── */

function BeforeEffectButtonDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Hover only (default) — pill aparece só no hover">
          <BeforeEffectButton>Button</BeforeEffectButton>
        </Frame>
        <Frame label="hoverOnly={false} — pill sempre visível, escurece no hover">
          <BeforeEffectButton hoverOnly={false}>Button</BeforeEffectButton>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function CallToActionButtonDemo() {
  return (
    <Frame label="Call to action — badge, mensagem e seta">
      <CallToActionButton />
    </Frame>
  );
}

function GrowingButtonDemo() {
  return (
    <Frame label="Growing button — passe o mouse pra revelar o rótulo" align="start">
      <GrowingButton label="Feature list" />
    </Frame>
  );
}

function ModernAnimatedButtonDemo() {
  return (
    <Frame label="Modern animated button — luz girando ao redor da borda">
      <ModernAnimatedButton />
    </Frame>
  );
}

function ButtonGroupDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Attached (default)">
        <Frame label="Horizontal">
          <ButtonGroup aria-label="Text alignment">
            <Button variant="outline">Left</Button>
            <Button variant="outline">Center</Button>
            <Button variant="outline">Right</Button>
          </ButtonGroup>
        </Frame>
        <Frame label="Vertical">
          <ButtonGroup orientation="vertical" aria-label="View options">
            <Button variant="outline">Top</Button>
            <Button variant="outline">Middle</Button>
            <Button variant="outline">Bottom</Button>
          </ButtonGroup>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Detached">
        <Frame label="attached={false}">
          <ButtonGroup attached={false} aria-label="Quick actions">
            <Button variant="outline" size="sm">
              Copy
            </Button>
            <Button variant="outline" size="sm">
              Duplicate
            </Button>
            <Button variant="outline" size="sm" intent="danger">
              Delete
            </Button>
          </ButtonGroup>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function DualActionButtonDemo() {
  return (
    <Frame label="Dual Action Button — salvar (assíncrono) + explorar site (link)">
      <DualActionButton
        onSave={() => new Promise((resolve) => setTimeout(resolve, 1200))}
        secondaryHref="https://kikito.tv"
      />
    </Frame>
  );
}

function RatingInputDemo() {
  const [val, setVal] = useState(0);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Default stars (controlled)">
          <div className="flex flex-col items-center gap-2">
            <RatingInput value={val} onChange={setVal} showValue />
            <p className="text-body-caption text-faint">Value: {val}</p>
          </div>
        </Frame>
        <Frame label="Read-only">
          <RatingInput value={3.5} readOnly showValue />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="SM · MD · LG">
          <div className="flex flex-col gap-4 items-start">
            <RatingInput value={4} size="sm" readOnly />
            <RatingInput value={4} size="md" readOnly />
            <RatingInput value={4} size="lg" readOnly />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Custom icons">
        <Frame label="Heart emoji">
          <RatingInput value={3} readOnly icon="❤️" emptyIcon="🤍" max={5} />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="States">
        <Frame label="Disabled">
          <RatingInput value={2} disabled />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function FabDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Position">
        <Frame label="Speed-dial (bottom-right)">
          {/* [contain:layout]: cria containing-block pra descendente position:fixed — sem isso o
              Fab escapa da caixa e fica preso no canto real do viewport em vez de dentro do demo */}
          <div className="relative w-72 h-56 rounded-(--radius-lg) border border-rule bg-base overflow-hidden [contain:layout]">
            <Fab
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              }
              position="bottom-right"
              actions={[
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  ),
                  label: "Add",
                  onClick: () => {},
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                  ),
                  label: "Edit",
                  onClick: () => {},
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14H6L5 6" />
                    </svg>
                  ),
                  label: "Delete",
                  onClick: () => {},
                },
              ]}
            />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents">
        <Frame label="Intent colors">
          <div className="flex gap-6">
            {(["primary", "secondary", "success", "warning", "danger"] as const).map((i) => (
              <Fab
                key={i}
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                }
                position="inline"
                intent={i}
                tooltip={`Adicionar (${i})`}
              />
            ))}
          </div>
        </Frame>
        <Frame label="Sizes">
          <div className="flex items-end gap-6">
            {(["sm", "md", "lg"] as const).map((s) => (
              <Fab
                key={s}
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                }
                position="inline"
                size={s}
                tooltip={`Tamanho ${s}`}
              />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      {/* achado: QuickActions (overlays/quick-actions) implementava o mesmo conceito
          (botão circular + speed-dial) sem nenhum absorbs ligando os dois. Fab ganhou
          position="inline" + placement de 4 direções + intent por ação especificamente
          pra poder absorver de verdade — QuickActions agora é um wrapper fino sobre isto */}
      <ShowcaseSection title="Inline (absorvido do QuickActions)">
        <Frame label="placement — 4 direções, cor por ação">
          <div className="flex items-center justify-center gap-16 py-8">
            {(["top", "bottom", "left", "right"] as const).map((p) => (
              <Fab
                key={p}
                icon="+"
                position="inline"
                placement={p}
                tooltip={`Abrir (${p})`}
                actions={[
                  { icon: "✓", label: "Confirmar", intent: "success", onClick: () => {} },
                  { icon: "!", label: "Avisar", intent: "warning", onClick: () => {} },
                  { icon: "✕", label: "Cancelar", intent: "danger", onClick: () => {} },
                ]}
              />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

const formDemoSchema = z.object({
  username: z.string().min(2, "Mínimo de 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  bio: z.string().max(160, "Máximo de 160 caracteres").optional(),
});
type FormDemoValues = z.infer<typeof formDemoSchema>;

function FormDemo() {
  const [submitted, setSubmitted] = useState<FormDemoValues | null>(null);
  const form = useForm<FormDemoValues>({
    resolver: zodResolver(formDemoSchema),
    defaultValues: { username: "", email: "", bio: "" },
  });

  function onSubmit(values: FormDemoValues) {
    setSubmitted(values);
  }

  return (
    <div className="flex flex-col">
      <ShowcaseSection title="React Hook Form + Zod">
        <Frame label="validação real — tente enviar vazio">
          <RhfForm {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-(--spacing-lg) w-full max-w-sm">
              <RhfFormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <RhfFormItem>
                    <RhfFormLabel>Usuário</RhfFormLabel>
                    <RhfFormControl>
                      <Input placeholder="seu_usuario" {...field} />
                    </RhfFormControl>
                    <RhfFormDescription>Nome público exibido no perfil.</RhfFormDescription>
                    <RhfFormMessage />
                  </RhfFormItem>
                )}
              />
              <RhfFormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <RhfFormItem>
                    <RhfFormLabel>E-mail</RhfFormLabel>
                    <RhfFormControl>
                      <Input type="email" placeholder="voce@exemplo.com" {...field} />
                    </RhfFormControl>
                    <RhfFormMessage />
                  </RhfFormItem>
                )}
              />
              <RhfFormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <RhfFormItem>
                    <RhfFormLabel>Bio</RhfFormLabel>
                    <RhfFormControl>
                      <Input placeholder="Conte um pouco sobre você" {...field} />
                    </RhfFormControl>
                    <RhfFormMessage />
                  </RhfFormItem>
                )}
              />
              <Button type="submit" intent="primary">
                Enviar
              </Button>
              {submitted && (
                <pre className="text-body-caption text-faint bg-graphite-2 rounded-(--radius-sm) p-(--spacing-md) overflow-x-auto">
                  {JSON.stringify(submitted, null, 2)}
                </pre>
              )}
            </form>
          </RhfForm>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function FormFieldDemo() {
  // htmlFor/id/aria-describedby conectados manualmente aqui — FormField gera o id do
  // hint/erro a partir de htmlFor, mas não injeta props no filho (ver JSDoc do componente)
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Basic usage">
        <Frame label="Label + hint" align="start">
          <div className="w-full max-w-sm">
            <FormField label="Email address" hint="We'll never share your email." htmlFor="ff-email">
              <Input id="ff-email" placeholder="you@example.com" aria-describedby="ff-email-description" />
            </FormField>
          </div>
        </Frame>
        <Frame label="Required" align="start">
          <div className="w-full max-w-sm">
            <FormField label="Username" required htmlFor="ff-username">
              <Input id="ff-username" placeholder="Enter username" required />
            </FormField>
          </div>
        </Frame>
        <Frame label="Error message" align="start">
          <div className="w-full max-w-sm">
            <FormField label="Password" errorMessage="Password must be at least 8 characters." htmlFor="ff-password">
              <Input
                id="ff-password"
                type="password"
                placeholder="••••••••"
                status="error"
                aria-invalid
                aria-describedby="ff-password-description"
              />
            </FormField>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function RibbonDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Positions">
        <Frame label="Top-right (default)">
          <div className="flex gap-6">
            <Ribbon label="New" intent="primary">
              <div className="w-40 h-24 rounded-(--radius-md) border border-rule bg-raised flex items-center justify-center text-body-callout text-foreground">
                Card
              </div>
            </Ribbon>
            <Ribbon label="Hot" intent="danger" position="top-left">
              <div className="w-40 h-24 rounded-(--radius-md) border border-rule bg-raised flex items-center justify-center text-body-callout text-foreground">
                Card
              </div>
            </Ribbon>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents">
        <Frame label="All intent colors">
          <div className="flex flex-wrap gap-4">
            {(["primary", "secondary", "success", "warning", "danger", "neutral"] as const).map((i) => (
              <Ribbon key={i} label={i} intent={i}>
                <div className="w-28 h-20 rounded-(--radius-md) border border-rule bg-raised flex items-center justify-center text-body-caption text-muted capitalize">
                  {i}
                </div>
              </Ribbon>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function FloatingLabelInputDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Outline" align="start">
          <div className="w-full max-w-sm">
            <FloatingLabelInput label="Email address" variant="outline" />
          </div>
        </Frame>
        <Frame label="Filled" align="start">
          <div className="w-full max-w-sm">
            <FloatingLabelInput label="Username" variant="filled" />
          </div>
        </Frame>
        <Frame label="Underline" align="start">
          <div className="w-full max-w-sm">
            <FloatingLabelInput label="Password" type="password" variant="underline" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="SM · MD · LG" align="start">
          <div className="w-full max-w-sm flex flex-col gap-6">
            <FloatingLabelInput label="Small" size="sm" />
            <FloatingLabelInput label="Medium" size="md" />
            <FloatingLabelInput label="Large" size="lg" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Pre-filled">
        <Frame label="Label floated on value" align="start">
          <div className="w-full max-w-sm">
            <FloatingLabelInput label="Full name" defaultValue="Jane Doe" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function NotificationBellDemo() {
  const [items, setItems] = useState([
    { id: "1", title: "New comment", body: "Alice replied to your post.", intent: "info" as const, read: false },
    { id: "2", title: "Build failed", body: "CI pipeline failed on main.", intent: "danger" as const, read: false },
    { id: "3", title: "PR approved", body: "Your PR was approved.", intent: "success" as const, read: true },
  ]);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Bell with unread badge + panel">
          <NotificationBell
            notifications={items}
            onRead={(id) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, read: true } : i)))}
            onReadAll={() => setItems((prev) => prev.map((i) => ({ ...i, read: true })))}
            onDismiss={(id) => setItems((prev) => prev.filter((i) => i.id !== id))}
          />
        </Frame>
        <Frame label="No unread notifications">
          <NotificationBell notifications={items.map((i) => ({ ...i, read: true }))} />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function AspectRatioDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Common ratios">
        <Frame label="16:9 (video)">
          <div className="w-72">
            <AspectRatio ratio={16 / 9}>
              <div className="h-full rounded-(--radius-md) bg-patina-soft border border-patina flex items-center justify-center text-body-callout text-patina font-semibold">
                16 : 9
              </div>
            </AspectRatio>
          </div>
        </Frame>
        <Frame label="1:1 (square)">
          <div className="w-48">
            <AspectRatio ratio={1}>
              <div className="h-full rounded-full bg-kinpaku-soft border border-kinpaku flex items-center justify-center text-body-callout text-kinpaku font-semibold">
                1 : 1
              </div>
            </AspectRatio>
          </div>
        </Frame>
        <Frame label="4:3 (classic)">
          <div className="w-64">
            <AspectRatio ratio={4 / 3}>
              <div className="h-full rounded-(--radius-md) bg-success-soft border border-success flex items-center justify-center text-body-callout text-success font-semibold">
                4 : 3
              </div>
            </AspectRatio>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ChipGroupDemo() {
  const [single, setSingle] = useState<string[]>(["react"]);
  const [multi, setMulti] = useState<string[]>(["ts", "tailwind"]);

  const chips = [
    { id: "react", label: "React" },
    { id: "vue", label: "Vue" },
    { id: "svelte", label: "Svelte" },
    { id: "ts", label: "TypeScript" },
    { id: "tailwind", label: "Tailwind" },
  ];

  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Selection modes">
        <Frame label="Single select">
          <div className="flex flex-col gap-3 items-center">
            <ChipGroup chips={chips} value={single} onChange={setSingle} />
            <p className="text-body-caption text-faint">Selected: {single.join(", ") || "none"}</p>
          </div>
        </Frame>
        <Frame label="Multi select">
          <div className="flex flex-col gap-3 items-center">
            <ChipGroup chips={chips} value={multi} onChange={setMulti} multiSelect />
            <p className="text-body-caption text-faint">Selected: {multi.join(", ")}</p>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents">
        <Frame label="Primary (default) · success · danger">
          <div className="flex flex-col gap-3">
            <ChipGroup chips={chips.slice(0, 3)} value={single} onChange={setSingle} intent="primary" />
            <ChipGroup chips={chips.slice(0, 3)} value={single} onChange={setSingle} intent="success" />
            <ChipGroup chips={chips.slice(0, 3)} value={single} onChange={setSingle} intent="danger" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function TagCloudDemo() {
  const [clicked, setClicked] = useState<string | null>(null);
  const tags = [
    { label: "React", weight: 10, intent: "primary" as const },
    { label: "TypeScript", weight: 8, intent: "secondary" as const },
    { label: "Next.js", weight: 9 },
    { label: "Tailwind", weight: 7, intent: "info" as const },
    { label: "Node.js", weight: 6, intent: "success" as const },
    { label: "GraphQL", weight: 5, intent: "danger" as const },
    { label: "Prisma", weight: 4 },
    { label: "Docker", weight: 5, intent: "warning" as const },
    { label: "AWS", weight: 3 },
    { label: "PostgreSQL", weight: 6 },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Weight-scaled tags with intents">
          <TagCloud items={tags} minSize={12} maxSize={24} />
        </Frame>
        <Frame label="Rotated (randomized angles)">
          <TagCloud items={tags} minSize={11} maxSize={22} randomRotate />
        </Frame>
        <Frame label="Clickable (onClick)">
          <div className="flex flex-col items-center gap-3">
            <TagCloud items={tags.slice(0, 5)} minSize={14} maxSize={22} onClick={(t) => setClicked(t.label)} />
            <p className="text-body-caption text-faint">Clicked: {clicked ?? "none"}</p>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function AccordionGroupDemo() {
  const rawItems = [
    {
      id: "1",
      title: "What is Kikito CN?",
      content: "A Tailwind v4 component library with semantic token aliases and zero CSS Modules.",
    },
    {
      id: "2",
      title: "How do I install it?",
      content:
        "Copy components to your ui/ directory, add the token bridge to globals.css, import cn() from @/lib/utils.",
    },
    {
      id: "3",
      title: "Does it support dark mode?",
      content: "Yes — all tokens adapt via CSS custom properties. Toggle .dark on the root element.",
    },
  ];
  const items = rawItems.map((i) => ({
    id: i.id,
    trigger: <span>{i.title}</span>,
    content: <p className="text-muted">{i.content}</p>,
  }));
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Types">
        <Frame label="Single open (accordion)" align="start">
          <div className="w-full max-w-lg">
            <AccordionGroup items={items} type="single" />
          </div>
        </Frame>
        <Frame label="Multiple open" align="start">
          <div className="w-full max-w-lg">
            <AccordionGroup items={items} type="multi" defaultOpen={["1", "2"]} />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Variants">
        <Frame label="Default · card · flush" align="start">
          <div className="w-full max-w-lg flex flex-col gap-6">
            <AccordionGroup items={items.slice(0, 2)} variant="default" />
            <AccordionGroup items={items.slice(0, 2)} variant="card" />
            <AccordionGroup items={items.slice(0, 2)} variant="flush" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function DotStepperDemo() {
  const [step, setStep] = useState(1);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Dot (default)">
          <div className="flex flex-col gap-4 items-center">
            <DotStepper steps={5} current={step} variant="dot" onChange={setStep} />
            <div className="flex gap-2">
              <Button size="xs" variant="outline" intent="neutral" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                Prev
              </Button>
              <Button size="xs" onClick={() => setStep((s) => Math.min(4, s + 1))}>
                Next
              </Button>
            </div>
          </div>
        </Frame>
        <Frame label="Dash">
          <DotStepper steps={5} current={step} variant="dash" />
        </Frame>
        <Frame label="Progress bar">
          <div className="w-72">
            <DotStepper steps={5} current={step} variant="progress" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ProgressStepsDemo() {
  const steps = [
    { label: "Order placed", description: "Confirmed #1042" },
    { label: "Processing", description: "Items packed" },
    { label: "Shipped", description: "In transit" },
    { label: "Delivered" },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Orientation">
        <Frame label="Horizontal (step 2 active)">
          <div className="w-full max-w-2xl">
            <ProgressSteps steps={steps} current={2} />
          </div>
        </Frame>
        <Frame label="Vertical" align="start">
          <ProgressSteps steps={steps} current={2} orientation="vertical" />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Completed state">
        <Frame label="All steps done">
          <div className="w-full max-w-2xl">
            <ProgressSteps steps={steps} current={4} />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function TimelineProgressDemo() {
  const steps = [
    { id: "1", label: "Account created", description: "Jan 15, 2024", status: "completed" as const },
    { id: "2", label: "Email verified", description: "Jan 15, 2024", status: "completed" as const },
    { id: "3", label: "Profile setup", description: "In progress…", status: "current" as const },
    { id: "4", label: "First project", description: "Pending", status: "upcoming" as const },
    { id: "5", label: "Invite team", description: "Pending", status: "upcoming" as const },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Vertical timeline progress" align="start">
          <TimelineProgress steps={steps} />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Error state">
        <Frame label="With failed step" align="start">
          <TimelineProgress
            steps={[
              ...steps.slice(0, 1),
              { id: "err", label: "Payment failed", description: "Card declined", status: "error" as const },
              ...steps.slice(2),
            ]}
          />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function FloatingBarDemo() {
  const [vis, setVis] = useState(true);
  const [topVis, setTopVis] = useState(true);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Floating action bar (toggle visibility + dismiss)">
          {/* [contain:layout]: cria containing-block pra descendente position:fixed — sem isso o
              FloatingBar escapa da caixa e fica preso no canto real do viewport (mesmo achado do Fab) */}
          <div className="relative w-full h-48 rounded-(--radius-lg) border border-rule bg-base overflow-hidden [contain:layout]">
            <FloatingBar visible={vis} position="bottom" onDismiss={() => setVis(false)}>
              <div className="flex items-center gap-3">
                <span className="text-body-callout text-foreground font-medium">3 items selected</span>
                <Button size="sm" variant="outline" intent="neutral">
                  Cancel
                </Button>
                <Button size="sm" intent="danger">
                  Delete
                </Button>
              </div>
            </FloatingBar>
            <div className="absolute inset-0 flex items-center justify-center">
              <Button size="sm" variant="outline" onClick={() => setVis((v) => !v)}>
                {vis ? "Hide bar" : "Show bar"}
              </Button>
            </div>
          </div>
        </Frame>
        <Frame label="Position: top">
          <div className="relative w-full h-48 rounded-(--radius-lg) border border-rule bg-base overflow-hidden [contain:layout]">
            <FloatingBar visible={topVis} position="top" onDismiss={() => setTopVis(false)}>
              <span className="text-body-callout text-foreground font-medium">Update available</span>
            </FloatingBar>
            <div className="absolute inset-0 flex items-center justify-center">
              <Button size="sm" variant="outline" onClick={() => setTopVis((v) => !v)}>
                {topVis ? "Hide bar" : "Show bar"}
              </Button>
            </div>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function MovingBorderDemo() {
  return (
    <Frame label="Moving Border — o ponto de luz percorre a borda">
      <MovingBorderButton className="text-body-callout">Kikito CN</MovingBorderButton>
    </Frame>
  );
}

function ShinyRotatingBorderButtonDemo() {
  return (
    <Frame label="Shiny Rotating Border Button — glow orbitando + texto com gradiente animado">
      <ShinyRotatingBorderButton>✨ This button is shiny</ShinyRotatingBorderButton>
    </Frame>
  );
}

function GithubStarsButtonDemo() {
  return (
    <Frame label="Github Stars Button — busca a contagem real de stars na API pública do GitHub">
      <GithubStarsButton repo="damien-schneider/cuicui">Star on GitHub</GithubStarsButton>
    </Frame>
  );
}

function HoverBorderGradientDemo() {
  return (
    <Frame label="Hover Border Gradient — a borda acende e salta entre os lados">
      <HoverBorderGradient className="text-body-callout font-medium">Passe o mouse</HoverBorderGradient>
    </Frame>
  );
}

function FloatingNavbarDemo() {
  return (
    <Frame label="Floating Navbar — some ao rolar pra baixo, volta ao rolar pra cima" noPad>
      {/* [contain:layout]: containing-block pro position:fixed do FloatingNav (mesmo cuidado do FloatingBar) */}
      <div className="relative h-64 w-full overflow-y-auto rounded-(--radius-lg) border border-rule bg-base [contain:layout]">
        <FloatingNav
          navItems={[
            { name: "Componentes", link: "#" },
            { name: "Blocos", link: "#" },
            { name: "Changelog", link: "#" },
          ]}
          className="!absolute"
        />
        <div className="h-[48rem] p-6 text-body-callout text-muted">Role esta área pra ver a nav aparecer e sumir.</div>
      </div>
    </Frame>
  );
}

function NavbarMenuDemo() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <Frame label="Navbar Menu — mega-menu no hover" noPad>
      <div className="flex h-64 w-full items-start justify-center pt-6">
        <Menu setActive={setActive}>
          <MenuItem setActive={setActive} active={active} item="Produtos">
            <div className="flex flex-col gap-3">
              <HoveredLink href="#">Kikito CN</HoveredLink>
              <HoveredLink href="#">Templates</HoveredLink>
              <HoveredLink href="#">Blocos</HoveredLink>
            </div>
          </MenuItem>
          <MenuItem setActive={setActive} active={active} item="Recursos">
            <ProductItem
              title="Design tokens"
              description="Cores, tipografia, espaçamento e motion."
              href="#"
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='70'%3E%3Crect width='140' height='70' fill='%23234E52'/%3E%3C/svg%3E"
            />
          </MenuItem>
        </Menu>
      </div>
    </Frame>
  );
}

function SimpleWithCtaDemo() {
  const items = [
    { label: "Icons", href: "#" },
    { label: "App", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Buy Icons", href: "#", cta: true },
  ];
  return (
    <Frame label="Barra de links compacta com item de destaque (CTA), sem submenu" noPad>
      <div className="flex justify-center p-8">
        <SimpleWithCta items={items} />
      </div>
    </Frame>
  );
}

function FloatingMenuDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Placements">
        <Frame label="Click trigger → hover menu">
          <div className="flex flex-wrap gap-6 justify-center">
            {(["top", "bottom", "left", "right"] as const).map((placement) => (
              <FloatingMenu
                key={placement}
                placement={placement}
                trigger={
                  <Button variant="outline" size="sm">
                    {placement}
                  </Button>
                }
                items={[
                  { id: "edit", label: "Edit", onClick: () => {} },
                  { id: "dup", label: "Duplicate", onClick: () => {} },
                  { id: "del", label: "Delete", onClick: () => {}, intent: "danger" as const },
                ]}
              />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function MetricCardDemo() {
  const data = [12, 24, 18, 36, 28, 42, 38, 55];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Trend variants">
        <Frame label="Up · down · neutral">
          <div className="flex flex-wrap gap-4">
            <MetricCard label="Revenue" value="$42,890" trend="up" trendValue="+12%" sparkline={data} />
            <MetricCard
              label="Churn Rate"
              value="2.1%"
              trend="down"
              trendValue="-0.4%"
              sparkline={data.map((v) => 60 - v)}
              intent="success"
            />
            <MetricCard
              label="Sessions"
              value="8,214"
              trend="flat"
              trendValue="0%"
              sparkline={[30, 32, 29, 31, 30, 33, 31, 30]}
              intent="info"
            />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Loading">
        <Frame label="Skeleton state">
          <MetricCard label="" value="" loading />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function StatsCardDemo() {
  const stats = [
    { label: "Users", value: "12,849" },
    { label: "Revenue", value: "$84,200" },
    { label: "Conversion", value: "3.2%" },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Column counts">
        <Frame label="2 columns">
          <div className="w-full max-w-md">
            <StatsCard stats={stats.slice(0, 2)} />
          </div>
        </Frame>
        <Frame label="3 columns">
          <div className="w-full max-w-xl">
            <StatsCard stats={stats} />
          </div>
        </Frame>
        <Frame label="4 columns">
          <div className="w-full max-w-2xl">
            <StatsCard stats={[...stats, { label: "NPS", value: "72" }]} />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function NoteCardDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Colors">
        <Frame label="All 6 pastel colors">
          <div className="flex flex-wrap gap-4">
            {(["yellow", "pink", "blue", "green", "purple", "orange"] as const).map((color) => (
              <NoteCard key={color} color={color}>
                <p className="font-semibold capitalize">{color}</p>
                <p className="text-sm mt-1">Quick sticky note with pin decoration and optional rotation.</p>
              </NoteCard>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Rotation">
        <Frame label="Rotated (skewed layout)">
          <div className="flex flex-wrap gap-4">
            <NoteCard color="yellow" rotate={-3}>
              <p className="font-semibold">Note A</p>
              <p className="text-sm">Slight tilt.</p>
            </NoteCard>
            <NoteCard color="pink" rotate={2}>
              <p className="font-semibold">Note B</p>
              <p className="text-sm">Different angle.</p>
            </NoteCard>
            <NoteCard color="blue" rotate={-1} author="Alex" date="Aug 27">
              <p className="font-semibold">Note C</p>
              <p className="text-sm">With author and date footer.</p>
            </NoteCard>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function NoticeBarDemo() {
  const [dismissed, setDismissed] = useState(false);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Intents">
        <Frame label="All 5 intents" align="start">
          <div className="flex flex-col gap-2 w-full max-w-lg">
            {(["info", "success", "warning", "danger", "neutral"] as const).map((intent) => (
              <NoticeBar key={intent} intent={intent}>
                This is a {intent} notice bar.
              </NoticeBar>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Features">
        <Frame label="Dismissible · with action" align="start">
          <div className="flex flex-col gap-2 w-full max-w-lg">
            {dismissed ? (
              <button
                type="button"
                className="text-body-callout text-patina underline self-start"
                onClick={() => setDismissed(false)}
              >
                Show notice again
              </button>
            ) : (
              <NoticeBar intent="info" dismissible action={{ label: "Learn more", onClick: () => setDismissed(true) }}>
                A new version is available.
              </NoticeBar>
            )}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ReadMoreDemo() {
  const longText =
    "Kikito CN is a semantic design system built on top of Tailwind CSS v4, using CSS custom properties for theming and a token bridge that keeps the dashboard and the published component library visually independent while sharing the same typography scale. Every color, radius and spacing value resolves through a canonical token instead of a raw utility class.";
  return (
    <div className="flex flex-col gap-6 w-full max-w-md">
      <Frame label="Default (maxLength=150)" align="start">
        <p className="text-body-callout text-foreground">
          <ReadMore>{longText}</ReadMore>
        </p>
      </Frame>
      <Frame label="Custom labels and shorter maxLength" align="start">
        <p className="text-body-callout text-foreground">
          <ReadMore maxLength={60} expandLabel="Expand" collapseLabel="Collapse">
            {longText}
          </ReadMore>
        </p>
      </Frame>
    </div>
  );
}

function ReceiptCardDemo() {
  const items = [
    { label: "Coffee (×2)", value: 7.0 },
    { label: "Croissant", value: 3.5 },
    { label: "Orange juice (member price)", value: 4.25, highlight: true },
  ];
  const subtotal = items.reduce((s, i) => s + Number(i.value), 0);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Receipt card with total">
          <ReceiptCard
            from="The Coffee House"
            date={new Date()}
            items={items}
            discount={1.5}
            tax={0.68}
            currency="$"
            total={subtotal - 1.5 + 0.68}
            status="paid"
          />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Status">
        <Frame label="Pending · Cancelled">
          <div className="flex flex-wrap gap-6">
            <ReceiptCard title="Invoice #1042" total={120} status="pending" />
            <ReceiptCard title="Invoice #1039" total={45} status="cancelled" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function PricingCardDemo() {
  const features = [
    { label: "5 projects", included: true },
    { label: "50 GB storage", included: true },
    { label: "API access", included: true },
    { label: "Priority support", included: false },
    { label: "Custom domain", included: false },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Plans">
        <Frame label="Regular · Highlighted">
          <div className="flex flex-wrap gap-4">
            <PricingCard name="Starter" price="9" period="mo" features={features} cta="Get started" />
            <PricingCard
              name="Pro"
              price="29"
              period="mo"
              features={[
                ...features,
                { label: "Priority support", included: true },
                { label: "Custom domain", included: true },
              ]}
              cta="Start free trial"
              highlighted
              badge="Most popular"
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SquishPricingCardDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Tiers">
        <Frame label="Hover cada card — fundo, preço e botão reagem elástico">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <SquishPricingCard
              label="Individual"
              price="299"
              description="For individuals who want to understand why their landing pages aren't working"
              cta="Sign up"
              intent="violet"
              shape="orbit"
            />
            <SquishPricingCard
              label="Company"
              price="999"
              description="For mid-sized companies who are serious about boosting their revenue by 30%"
              cta="Sign up"
              intent="rose"
              shape="domino"
            />
            <SquishPricingCard
              label="Enterprise"
              price="4,999"
              description="For large enterprises looking to outsource their conversion rate optimization"
              cta="Book a call"
              intent="info"
              shape="hive"
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function FeatureListDemo() {
  const features = [
    { title: "Unlimited projects" },
    { title: "API access" },
    { title: "Priority support" },
    { title: "Custom domains" },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Check (default)">
          <FeatureList items={features} variant="check" />
        </Frame>
        <Frame label="Numbered">
          <FeatureList items={features} variant="numbered" />
        </Frame>
        <Frame label="Icon (custom)">
          <FeatureList items={features.map((f) => ({ ...f, icon: <span>⚡</span> }))} variant="icon" />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents">
        <Frame label="All intent colors">
          <div className="flex flex-wrap gap-8">
            {(["primary", "success", "danger"] as const).map((i) => (
              <FeatureList key={i} items={features.slice(0, 3)} intent={i} />
            ))}
          </div>
        </Frame>
        <Frame label="Item indisponível (available: false)">
          <FeatureList
            items={[
              ...features.slice(0, 2),
              { title: "White-label branding", description: "Plano Enterprise apenas", available: false },
            ]}
          />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function VerticalNavDemo() {
  const [activeId, setActiveId] = useState("components");
  const items = [
    { id: "home", label: "Home", href: "#", icon: "🏠" },
    { id: "inbox", label: "Inbox", href: "#", icon: "📥", badge: 12 },
    {
      id: "design",
      label: "Design",
      icon: "🎨",
      children: [
        { id: "tokens", label: "Tokens", href: "#" },
        { id: "components", label: "Components", href: "#", badge: "34" },
      ],
    },
    { id: "docs", label: "Documentation", href: "#", icon: "📖" },
    { id: "settings", label: "Settings", href: "#", icon: "⚙️", disabled: true },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Collapsible tree nav (badge, disabled item, onSelect)" align="start">
          <div className="w-56 border border-rule rounded-(--radius-lg) bg-base">
            <VerticalNav items={items} activeId={activeId} onSelect={setActiveId} />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SideMenuSmoothHoverDemo() {
  const items = [
    { id: "tab1", label: "Overview", href: "#" },
    { id: "tab2", label: "Analytics", href: "#" },
    { id: "tab3", label: "Reports", href: "#" },
    { id: "tab4", label: "Settings", href: "#" },
  ];
  return (
    <Frame label="Hover assimétrico — entra instantâneo, sai com delay" align="start">
      <div className="w-56 border border-rule rounded-(--radius-lg) bg-base p-2">
        <SideMenuSmoothHover items={items} />
      </div>
    </Frame>
  );
}

function ChatKitIcon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}
const CHAT_KIT_ICON_PATH = {
  check: "M20 6L9 17l-5-5",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6",
  image: "M3 3h18v18H3zM8.5 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21",
  x: "M18 6L6 18M6 6l12 12",
  retry: "M21 12a9 9 0 1 1-3-6.7M21 3v6h-6",
};

function MarkerDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="default · border · separator">
          <div className="flex flex-col gap-(--spacing-lg) w-full max-w-md">
            <Marker>
              <MarkerIcon>
                <ChatKitIcon path={CHAT_KIT_ICON_PATH.check} />
              </MarkerIcon>
              <MarkerContent>Explorou 4 arquivos</MarkerContent>
            </Marker>
            <Marker variant="border">
              <MarkerContent>Sessão retomada de um checkpoint salvo.</MarkerContent>
            </Marker>
            <Marker variant="separator">
              <MarkerContent>Hoje</MarkerContent>
            </Marker>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function BubbleDemo() {
  const variants = ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] as const;
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="7 intents">
          <div className="flex flex-col gap-(--spacing-sm) w-full max-w-md">
            {variants.map((v) => (
              <Bubble key={v} variant={v}>
                <BubbleContent>{v}</BubbleContent>
              </Bubble>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Alinhamento + reactions">
        <Frame label="start · end — reactions sobrepondo a borda da bolha">
          <div className="flex flex-col gap-(--spacing-2xl) w-full max-w-md">
            <Bubble align="start" variant="muted">
              <BubbleContent>Oi! Como posso ajudar?</BubbleContent>
            </Bubble>
            <Bubble align="end" variant="default">
              <BubbleContent>Preciso de ajuda com o deploy.</BubbleContent>
              <BubbleReactions side="bottom" align="end">
                <span>👍</span>
                <span>🔥</span>
              </BubbleReactions>
            </Bubble>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function MessageDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Conversa">
        <Frame label='align="start" (outro) · align="end" (você)'>
          <div className="flex flex-col gap-(--spacing-lg) w-full max-w-lg">
            <Message align="start">
              <MessageAvatar name="Kiki" />
              <MessageContent>
                <MessageHeader>Kiki · 09:41</MessageHeader>
                <Bubble variant="muted">
                  <BubbleContent>Bom dia! Já vi seu PR.</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
            <Message align="end">
              <MessageAvatar name="Você" />
              <MessageContent>
                <Bubble variant="default">
                  <BubbleContent>Show, valeu por revisar 🙏</BubbleContent>
                </Bubble>
                <MessageFooter>Enviado · 09:42</MessageFooter>
              </MessageContent>
            </Message>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="MessageGroup — mesmo remetente">
        <Frame label="2 mensagens seguidas, espaçamento mais apertado, avatar só na última">
          <div className="w-full max-w-lg">
            <MessageGroup>
              <Message align="start">
                <MessageAvatar name="Kiki" />
                <MessageContent>
                  <Bubble variant="muted">
                    <BubbleContent>Rodei os testes.</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
              <Message align="start">
                <div className="w-8 shrink-0" aria-hidden="true" />
                <MessageContent>
                  <Bubble variant="muted">
                    <BubbleContent>Tudo verde ✅</BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            </MessageGroup>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function AttachmentDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Estados">
        <Frame label="done · uploading (shimmer) · error">
          <div className="flex flex-col gap-(--spacing-sm) w-full max-w-sm">
            <Attachment>
              <AttachmentMedia>
                <ChatKitIcon path={CHAT_KIT_ICON_PATH.file} />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>sales-dashboard.pdf</AttachmentTitle>
                <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label="Remover sales-dashboard.pdf">
                  <ChatKitIcon path={CHAT_KIT_ICON_PATH.x} />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
            <Attachment state="uploading">
              <AttachmentMedia>
                <ChatKitIcon path={CHAT_KIT_ICON_PATH.file} />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>relatorio-q3.xlsx</AttachmentTitle>
                <AttachmentDescription>Enviando…</AttachmentDescription>
              </AttachmentContent>
            </Attachment>
            <Attachment state="error">
              <AttachmentMedia>
                <ChatKitIcon path={CHAT_KIT_ICON_PATH.file} />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>video-demo.mp4</AttachmentTitle>
                <AttachmentDescription>Falha no envio</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label="Tentar de novo">
                  <ChatKitIcon path={CHAT_KIT_ICON_PATH.retry} />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Group — scroll horizontal com fade nas bordas">
        <Frame label="AttachmentGroup">
          <AttachmentGroup className="w-full max-w-sm">
            {[1, 2, 3, 4].map((i) => (
              <Attachment key={i} size="sm" orientation="vertical" className="w-28 shrink-0">
                <AttachmentMedia variant="image">
                  <ChatKitIcon path={CHAT_KIT_ICON_PATH.image} />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>foto-{i}.jpg</AttachmentTitle>
                </AttachmentContent>
              </Attachment>
            ))}
          </AttachmentGroup>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function MessageScrollerDemo() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Bem-vindo ao chat!", align: "start" as const },
    { id: 2, text: "Oi! Vamos testar o auto-scroll.", align: "end" as const },
  ]);

  function addMessage() {
    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        text: `Mensagem nova #${prev.length + 1} — role pra cima antes de clicar de novo`,
        align: prev.length % 2 === 0 ? "end" : "start",
      },
    ]);
  }

  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Auto-follow no streaming + botão de pular pro fim">
        <Frame label="clique em 'Nova mensagem' — se você não rolou pra cima, segue sozinho pro fim">
          <div className="flex flex-col gap-(--spacing-md) w-full max-w-lg">
            <Button size="sm" variant="outline" intent="neutral" onClick={addMessage}>
              + Nova mensagem
            </Button>
            <div
              data-testid="message-scroller-demo"
              className="h-72 border border-rule rounded-(--radius-lg) overflow-hidden bg-canvas"
            >
              <MessageScrollerProvider autoScroll>
                <MessageScroller className="h-full">
                  <MessageScrollerViewport>
                    <MessageScrollerContent>
                      {messages.map((m) => (
                        <MessageScrollerItem key={m.id}>
                          <Message align={m.align}>
                            <MessageAvatar name={m.align === "end" ? "Você" : "Kiki"} size="xs" />
                            <MessageContent>
                              <Bubble variant={m.align === "end" ? "default" : "muted"} align={m.align}>
                                <BubbleContent>{m.text}</BubbleContent>
                              </Bubble>
                            </MessageContent>
                          </Message>
                        </MessageScrollerItem>
                      ))}
                    </MessageScrollerContent>
                  </MessageScrollerViewport>
                  <MessageScrollerButton side="end" />
                </MessageScroller>
              </MessageScrollerProvider>
            </div>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ChatBubbleDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Bubbles">
        <Frame label="Sent · received (with avatar)" align="start">
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <ChatBubble message="Hey! How's the project going?" side="left" senderName="Alice" avatarFallback="AL" />
            <ChatBubble message="Great! Almost done with the new components 🎉" side="right" status="read" />
            <ChatBubble message="Can't wait to see them!" side="left" senderName="Alice" avatarFallback="AL" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Typing indicator">
        <Frame label="Animated dots">
          <ChatBubble message="" isTyping side="left" senderName="Alice" />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Message status">
        <Frame label="Sent · delivered · read">
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <ChatBubble message="Sent" side="right" status="sent" />
            <ChatBubble message="Delivered" side="right" status="delivered" />
            <ChatBubble message="Read" side="right" status="read" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function TerminalBlockDemo() {
  const lines: import("@/components/ui/cn/terminal-block/terminal-block.types").TerminalLine[] = [
    { text: "$ npm install @kikito/cn", type: "command" },
    { text: "> Installing packages…", type: "output" },
    { text: "> Added 42 packages in 2.1s", type: "success" },
    { text: "$ npm run dev", type: "command" },
    { text: "> Ready on http://localhost:3000", type: "info" },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Terminal block">
          <div className="w-full max-w-lg">
            <TerminalBlock lines={lines} title="Terminal" />
          </div>
        </Frame>
        <Frame label="Animated typing">
          <div className="w-full max-w-lg">
            <TerminalBlock lines={lines} title="Output" animate />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function PasswordStrengthDemo() {
  const [pwd, setPwd] = useState("");
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Live strength meter" align="start">
          <div className="w-full max-w-sm flex flex-col gap-3">
            <Input
              label="Password"
              type="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              placeholder="Enter a password…"
            />
            <PasswordStrength value={pwd} />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function WindowFrameDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Chrome styles">
        <Frame label="macOS">
          <div className="w-full max-w-md">
            <WindowFrame variant="macos" title="index.tsx">
              <div className="p-4 font-mono text-body-caption text-foreground bg-[#0d1117]">
                <span className="text-[#79c0ff]">const</span> <span className="text-[#e6edf3]">greeting</span>{" "}
                <span className="text-[#ff7b72]">=</span>{" "}
                <span className="text-[#a5d6ff]">&apos;Hello, world!&apos;</span>
              </div>
            </WindowFrame>
          </div>
        </Frame>
        <Frame label="Windows">
          <div className="w-full max-w-md">
            <WindowFrame variant="windows" title="Notepad — untitled.txt">
              <div className="p-4 text-body-callout text-foreground bg-canvas">Hello, world!</div>
            </WindowFrame>
          </div>
        </Frame>
        <Frame label="Minimal">
          <div className="w-full max-w-md">
            <WindowFrame variant="minimal">
              <div className="p-4 text-body-callout text-muted">Content goes here</div>
            </WindowFrame>
          </div>
        </Frame>
        <Frame label="Com barra de URL (macOS)">
          <div className="w-full max-w-md">
            <WindowFrame variant="macos" url="https://kikito.dev">
              <div className="p-4 text-body-callout text-muted bg-canvas">Browser preview mockup</div>
            </WindowFrame>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function KeyboardShortcutsDemo() {
  const [open, setOpen] = useState(false);
  const groups = [
    {
      title: "Navigation",
      shortcuts: [
        { label: "Open command palette", keys: ["⌘", "K"] },
        { label: "Toggle sidebar", keys: ["⌘", "/"] },
      ],
    },
    {
      title: "Editing",
      shortcuts: [
        { label: "Save file", keys: ["⌘", "S"] },
        { label: "Undo", keys: ["⌘", "Z"] },
        { label: "Redo", keys: ["⌘", "Shift", "Z"] },
      ],
    },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Click to open shortcuts modal">
          <div className="flex flex-col items-center gap-3">
            <Button onClick={() => setOpen(true)} variant="outline">
              Show keyboard shortcuts
            </Button>
            <p className="text-body-caption text-faint">Press ? to open</p>
            <KeyboardShortcuts groups={groups} isOpen={open} onClose={() => setOpen(false)} />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const today = new Date();
  const events = [
    { id: 1, date: new Date(today.getFullYear(), today.getMonth(), 5), title: "Team sync", color: "var(--ks-primary)" },
    { id: 2, date: new Date(today.getFullYear(), today.getMonth(), 12), title: "Release", color: "var(--ks-success)" },
    {
      id: 3,
      date: new Date(today.getFullYear(), today.getMonth(), 20),
      title: "All-hands",
      color: "var(--ks-warning)",
    },
  ];
  const [clickedEvent, setClickedEvent] = useState<string | null>(null);

  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Calendar picker with events">
          <div className="flex flex-col items-center gap-3">
            <Calendar value={date} onChange={setDate} events={events} />
            {date && <p className="text-body-caption text-faint">Selected: {date.toLocaleDateString()}</p>}
          </div>
        </Frame>
        <Frame label="Uncontrolled (defaultValue) + onEventClick">
          <div className="flex flex-col items-center gap-3">
            <Calendar defaultValue={today} events={events} onEventClick={(e) => setClickedEvent(e.title)} />
            <p className="text-body-caption text-faint">Clicked event: {clickedEvent ?? "none"}</p>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Selection modes">
        <Frame label='mode="range" — clique 2x marca início/fim'>
          <CalendarRangeDemo />
        </Frame>
        <Frame label='mode="multiple" — cada data alterna independente'>
          <CalendarMultipleDemo />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function CalendarRangeDemo() {
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({ start: null, end: null });
  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar mode="range" value={range} onChange={setRange} />
      <p className="text-body-caption text-faint">
        {range.start ? range.start.toLocaleDateString() : "—"} → {range.end ? range.end.toLocaleDateString() : "—"}
      </p>
    </div>
  );
}

function CalendarMultipleDemo() {
  const [dates, setDates] = useState<Date[]>([]);
  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar mode="multiple" value={dates} onChange={setDates} />
      <p className="text-body-caption text-faint">{dates.length} selecionada(s)</p>
    </div>
  );
}

function SortableListDemo() {
  const [items, setItems] = useState<import("@/components/ui/cn/sortable-list").SortableItem[]>([
    { id: "1", content: <span className="text-body-callout text-foreground">Design tokens</span> },
    { id: "2", content: <span className="text-body-callout text-foreground">Button component</span> },
    { id: "3", content: <span className="text-body-callout text-foreground">Input component</span> },
    { id: "4", content: <span className="text-body-callout text-foreground">Badge component</span> },
    { id: "5", content: <span className="text-body-callout text-foreground">Modal overlay</span> },
  ]);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Drag to reorder (mouse) ou setas ↑/↓ no grip (teclado)" align="start">
          <div className="w-full max-w-sm">
            <SortableList items={items} onChange={setItems} />
          </div>
        </Frame>
        <Frame label="Disabled" align="start">
          <div className="w-full max-w-sm">
            <SortableList
              items={[
                { id: "d1", content: <span className="text-body-callout text-foreground">Locked item 1</span> },
                { id: "d2", content: <span className="text-body-callout text-foreground">Locked item 2</span> },
              ]}
              disabled
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function MediaPlayerDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Simulated audio player (sem src — progresso simulado por timer)">
          <div className="w-full max-w-md">
            <MediaPlayer type="audio" title="Ambient Track 01" artist="Kikito Studio" />
          </div>
        </Frame>
        {/* Com src real: exercita o <audio>/<video> de verdade, não só o timer
            simulado acima — mesmo padrão de asset externo já usado em
            ImageCropper (picsum.photos) e Avatar (pravatar.cc) */}
        <Frame label="Audio player (src real)">
          <div className="w-full max-w-md">
            <MediaPlayer
              type="audio"
              title="SoundHelix Song 1"
              artist="SoundHelix"
              src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            />
          </div>
        </Frame>
        <Frame label="Video player (src real)">
          <div className="w-full max-w-md">
            <MediaPlayer
              type="video"
              title="Big Buck Bunny"
              artist="Blender Foundation"
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function MenubarDemo() {
  const fileMenu = [
    { type: "item" as const, value: "new", label: "New File", shortcut: "⌘N", onClick: () => {} },
    { type: "item" as const, value: "open", label: "Open...", shortcut: "⌘O", onClick: () => {} },
    { type: "separator" as const },
    { type: "item" as const, value: "save", label: "Save", shortcut: "⌘S", onClick: () => {} },
    { type: "item" as const, value: "save-as", label: "Save As...", shortcut: "⇧⌘S", onClick: () => {} },
    { type: "separator" as const },
    { type: "item" as const, value: "close", label: "Close", danger: true, onClick: () => {} },
  ];
  const editMenu = [
    { type: "item" as const, value: "undo", label: "Undo", shortcut: "⌘Z", onClick: () => {} },
    { type: "item" as const, value: "redo", label: "Redo", shortcut: "⇧⌘Z", onClick: () => {} },
    { type: "separator" as const },
    { type: "item" as const, value: "cut", label: "Cut", shortcut: "⌘X", onClick: () => {} },
    { type: "item" as const, value: "copy", label: "Copy", shortcut: "⌘C", onClick: () => {} },
    { type: "item" as const, value: "paste", label: "Paste", shortcut: "⌘V", onClick: () => {} },
  ];
  const viewMenu = [
    { type: "item" as const, value: "zoom-in", label: "Zoom In", shortcut: "⌘+", onClick: () => {} },
    { type: "item" as const, value: "zoom-out", label: "Zoom Out", shortcut: "⌘-", onClick: () => {} },
    { type: "separator" as const },
    { type: "item" as const, value: "fullscreen", label: "Enter Full Screen", disabled: true, onClick: () => {} },
  ];

  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Barra de menu (File/Edit/View)">
        <Frame label="Clique num menu, depois passe o mouse pelos outros">
          <Menubar
            menus={[
              { label: "File", items: fileMenu },
              { label: "Edit", items: editMenu },
              { label: "View", items: viewMenu },
              { label: "Help", items: [], disabled: true },
            ]}
          />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function NavigationMenuDemo() {
  const items = [
    { label: "Home", href: "#home" },
    {
      label: "Products",
      children: [
        { label: "Kikito CN", href: "#cn" },
        { label: "Kikito TV", href: "#tv" },
      ],
    },
    { label: "Docs", href: "#docs" },
    { label: "Inbox", href: "#inbox", badge: 3 },
    { label: "Coming soon", href: "#soon", disabled: true },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Horizontal (top-nav)">
        <Frame label="With dropdown submenu, badge and disabled item">
          <div className="w-full border border-rule rounded-(--radius-lg) bg-base px-4 py-2">
            <CnNavigationMenu items={items} activeHref="#docs" onNavigate={(href) => console.log("navigate", href)} />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Vertical (sidebar)">
        <Frame label="Vertical orientation" align="start">
          <div className="w-56 border border-rule rounded-(--radius-lg) bg-base p-2">
            <CnNavigationMenu items={items} orientation="vertical" activeHref="#docs" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function VercelNavigationDemo() {
  const items = [
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Terms & conditions", href: "#" },
    { label: "Kikito.dev", href: "#" },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Hover (não persiste)">
        <Frame label="A pílula segue o mouse">
          <VercelNavigation items={items} trigger="hover" />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Click (persiste)">
        <Frame label="A pílula fica no item selecionado">
          <VercelNavigation items={items} trigger="click" defaultActiveIndex={0} />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function TextEditorDemo() {
  const [html, setHtml] = useState("<p>Type something <strong>rich</strong> here…</p>");
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Rich text editor with toolbar" align="start">
          <div className="w-full max-w-2xl">
            <TextEditor value={html} onChange={setHtml} minHeight={160} ariaLabel="Post content" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Disabled">
        <Frame label="Read-only content" align="start">
          <div className="w-full max-w-2xl">
            <TextEditor defaultValue="<h2>Locked</h2><p>This editor is disabled.</p>" disabled />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SignaturePadDemo() {
  const [img, setImg] = useState<string | null>(null);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Draw your signature" align="start">
          <div className="flex flex-col gap-3 items-center w-full">
            <SignaturePad width={480} height={180} onSave={setImg} />
            {img && (
              <img
                src={img}
                alt="Signature preview"
                className="max-w-[240px] border border-rule rounded-(--radius-md) p-2"
              />
            )}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Custom color + read-only">
        <div className="flex flex-wrap gap-6">
          <Frame label="Custom stroke color">
            {/* color e literal repassado direto pro canvas strokeStyle (API do browser
                não avalia CSS var) — valor de exemplo, não precisa ser token */}
            <SignaturePad width={320} height={140} color="#2563eb" />
          </Frame>
          <Frame label="Read-only (display only)">
            <SignaturePad width={320} height={140} readOnly />
          </Frame>
        </div>
      </ShowcaseSection>
    </div>
  );
}

function OnboardingTourDemo() {
  const [running, setRunning] = useState(false);
  const steps = [
    {
      target: "#tour-step-1",
      title: "Welcome!",
      content: "This is the first step of the onboarding tour.",
      placement: "bottom" as const,
    },
    {
      target: "#tour-step-2",
      title: "Here's the component",
      content: "This highlights the target element with a ring.",
      placement: "right" as const,
    },
    {
      target: "#tour-step-3",
      title: "Last step",
      content: "Click Done to finish the tour!",
      placement: "top" as const,
    },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Click Start Tour to launch">
          <div className="flex flex-col items-center gap-6 w-full">
            <div className="flex gap-4 items-start justify-between w-full max-w-sm">
              <div
                id="tour-step-1"
                className="px-3 py-2 rounded-(--radius-md) border border-rule bg-raised text-body-callout text-foreground"
              >
                Step 1
              </div>
              <div
                id="tour-step-2"
                className="px-3 py-2 rounded-(--radius-md) border border-rule bg-raised text-body-callout text-foreground"
              >
                Step 2
              </div>
              <div
                id="tour-step-3"
                className="px-3 py-2 rounded-(--radius-md) border border-rule bg-raised text-body-callout text-foreground"
              >
                Step 3
              </div>
            </div>
            <Button onClick={() => setRunning(true)} intent="primary">
              Start Tour
            </Button>
            {running && (
              <OnboardingTour
                steps={steps}
                isOpen={running}
                onClose={() => setRunning(false)}
                onComplete={() => setRunning(false)}
              />
            )}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function NativeSelectDemo() {
  const [fruit, setFruit] = useState("");
  const fruitOptions = [
    { value: "apple", label: "Maçã" },
    { value: "banana", label: "Banana" },
    { value: "grape", label: "Uva" },
  ];
  const groupedOptions = [
    { label: "Frutas", options: fruitOptions },
    {
      label: "Legumes",
      options: [
        { value: "carrot", label: "Cenoura" },
        { value: "potato", label: "Batata" },
      ],
    },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Básico">
        <Frame label="com placeholder — controlled">
          <NativeSelect
            options={fruitOptions}
            value={fruit}
            onChange={setFruit}
            placeholder="Escolha uma fruta"
            className="w-56"
          />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Optgroup">
        <Frame label="grupos de opções">
          <NativeSelect options={groupedOptions} defaultValue="banana" className="w-56" />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Variants">
        <Frame label="outline · filled · ghost">
          <div className="flex gap-(--spacing-md)">
            {(["outline", "filled", "ghost"] as const).map((v) => (
              <NativeSelect key={v} variant={v} options={fruitOptions} defaultValue="apple" className="w-40" />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="sm · md · lg">
          <div className="flex items-center gap-(--spacing-md)">
            {(["sm", "md", "lg"] as const).map((size) => (
              <NativeSelect key={size} size={size} options={fruitOptions} defaultValue="apple" className="w-36" />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="States">
        <Frame label="default · error · success · warning · disabled">
          <div className="flex flex-wrap gap-(--spacing-md)">
            {(["default", "error", "success", "warning"] as const).map((state) => (
              <NativeSelect key={state} state={state} options={fruitOptions} defaultValue="apple" className="w-40" />
            ))}
            <NativeSelect disabled options={fruitOptions} defaultValue="apple" className="w-40" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SelectDemo() {
  const [value, setValue] = useState("");
  const options = [
    { value: "react", label: "React" },
    { value: "vue", label: "Vue" },
    { value: "svelte", label: "Svelte" },
    { value: "solid", label: "SolidJS" },
    { value: "angular", label: "Angular", disabled: true },
  ];
  const grouped = [
    {
      label: "Frontend",
      options: [
        { value: "react", label: "React" },
        { value: "vue", label: "Vue" },
        { value: "svelte", label: "Svelte" },
      ],
    },
    {
      label: "Backend",
      options: [
        { value: "node", label: "Node.js" },
        { value: "deno", label: "Deno" },
      ],
    },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Outline (default)">
          <div className="w-full max-w-xs">
            <Select options={options} placeholder="Choose a framework…" value={value} onChange={setValue} />
          </div>
        </Frame>
        <Frame label="Filled">
          <div className="w-full max-w-xs">
            <Select options={options} variant="filled" placeholder="Choose a framework…" />
          </div>
        </Frame>
        <Frame label="Ghost">
          <div className="w-full max-w-xs">
            <Select options={options} variant="ghost" placeholder="Choose a framework…" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Features">
        <Frame label="With search">
          <div className="w-full max-w-xs">
            <Select options={options} searchable placeholder="Search frameworks…" />
          </div>
        </Frame>
        <Frame label="With groups">
          <div className="w-full max-w-xs">
            <Select options={grouped} placeholder="Choose…" />
          </div>
        </Frame>
        <Frame label="Clearable · error state">
          <div className="w-full max-w-xs">
            <Select options={options} clearable state="error" errorText="Selecione uma opção" placeholder="Required…" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="sm · md · lg">
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Select options={options} size="sm" placeholder="Small" />
            <Select options={options} size="md" placeholder="Medium" />
            <Select options={options} size="lg" placeholder="Large" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function TextareaDemo() {
  const [val, setVal] = useState("");
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="Outline (default)" align="start">
          <div className="w-full max-w-sm">
            <Textarea
              variant="outline"
              label="Message"
              placeholder="Type your message…"
              value={val}
              onChange={(e) => setVal(e.target.value)}
            />
          </div>
        </Frame>
        <Frame label="Filled" align="start">
          <div className="w-full max-w-sm">
            <Textarea variant="filled" label="Filled" placeholder="Filled style…" />
          </div>
        </Frame>
        <Frame label="Ghost" align="start">
          <div className="w-full max-w-sm">
            <Textarea variant="ghost" label="Ghost" placeholder="Ghost style…" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="States">
        <Frame label="Error · success" align="start">
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <Textarea state="error" errorText="Este campo é obrigatório" defaultValue="" placeholder="Error state" />
            <Textarea state="success" successText="Tudo certo!" defaultValue="Valid content" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Features">
        <Frame label="Auto-resize · char count" align="start">
          <div className="w-full max-w-sm">
            <Textarea
              autoResize
              maxRows={6}
              showCount
              maxLength={200}
              placeholder="Grows automatically…"
              helperText="Expand to up to 6 rows"
            />
          </div>
        </Frame>
        <Frame label="Floating label (paridade com Input.floatingLabel)" align="start">
          <div className="w-full max-w-sm">
            <Textarea floatingLabel label="Message" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function CheckboxDemo() {
  const [checked, setChecked] = useState(false);
  const [indeterminate, setIndeterminate] = useState(true);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="States">
        <Frame label="Unchecked · checked · indeterminate">
          <div className="flex flex-col gap-4">
            <Checkbox label="Unchecked" checked={false} />
            <Checkbox label="Checked" checked={true} />
            <Checkbox label="Indeterminate" indeterminate={true} />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Variants">
        <Frame label="Square · rounded · circle">
          <div className="flex flex-col gap-4">
            <Checkbox label="Square" variant="square" checked={true} />
            <Checkbox label="Rounded" variant="rounded" checked={true} />
            <Checkbox label="Circle" variant="circle" checked={true} />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents">
        <Frame label="All intents (checked)">
          <div className="flex flex-wrap gap-4">
            {(["primary", "secondary", "success", "destructive", "warning", "info"] as const).map((i) => (
              <Checkbox key={i} label={i} intent={i} checked={true} />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="With description · controlled">
        <Frame label="Interactive" align="start">
          <div className="flex flex-col gap-4">
            <Checkbox
              label="Enable notifications"
              description="You'll receive alerts via email and push"
              checked={checked}
              onChange={setChecked}
            />
            <Checkbox
              label="Partial selection"
              indeterminate={indeterminate}
              onChange={(v) => {
                setIndeterminate(false);
                setChecked(v);
              }}
            />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="sm · md · lg">
          <div className="flex flex-col gap-4">
            <Checkbox label="Small" size="sm" checked={true} />
            <Checkbox label="Medium" size="md" checked={true} />
            <Checkbox label="Large" size="lg" checked={true} />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function RadioDemo() {
  const [plan, setPlan] = useState("pro");
  const [cardPlan, setCardPlan] = useState("pro");
  const options = [
    { value: "free", label: "Free", helperText: "Up to 3 projects" },
    { value: "pro", label: "Pro", helperText: "Unlimited projects + API access" },
    { value: "enterprise", label: "Enterprise", helperText: "Custom SLA and dedicated support" },
  ];
  const RocketIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    </svg>
  );
  return (
    <div className="flex flex-col">
      <ShowcaseSection title='variant="card"'>
        <Frame label="icon + descrição + preço, card inteiro clicável" align="start">
          <RadioGroup
            variant="card"
            orientation="horizontal"
            value={cardPlan}
            onChange={setCardPlan}
            options={[
              { value: "free", label: "Free", description: "For side projects", price: "$0" },
              {
                value: "pro",
                label: "Pro",
                description: "For growing teams",
                price: "$19",
                icon: <RocketIcon />,
              },
              { value: "enterprise", label: "Enterprise", description: "Custom SLA", price: "Custom" },
            ]}
          />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="RadioGroup">
        <Frame label="Vertical (default)" align="start">
          <RadioGroup label="Subscription plan" options={options} value={plan} onChange={setPlan} />
        </Frame>
        <Frame label="Horizontal" align="start">
          <RadioGroup
            options={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
              { value: "system", label: "System" },
            ]}
            orientation="horizontal"
            defaultValue="system"
          />
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="sm · md · lg">
          <div className="flex flex-col gap-3">
            <Radio value="a" label="Small" size="sm" defaultChecked />
            <Radio value="b" label="Medium" size="md" defaultChecked />
            <Radio value="c" label="Large" size="lg" defaultChecked />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SwitchDemo() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Controlled switches" align="start">
          <div className="flex flex-col gap-5">
            <Switch
              label="Dark mode"
              description="Switch to dark theme globally"
              checked={darkMode}
              onChange={setDarkMode}
            />
            <Switch
              label="Notifications"
              description="Receive email and push alerts"
              checked={notifications}
              onChange={setNotifications}
            />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents">
        <Frame label="All intents (on)">
          <div className="flex flex-wrap gap-5">
            {(["primary", "secondary", "success", "destructive", "warning", "info"] as const).map((i) => (
              <Switch key={i} label={i} intent={i} defaultChecked />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Label position">
        <Frame label="Left · right">
          <div className="flex flex-col gap-4">
            <Switch label="Label on right (default)" labelPosition="right" defaultChecked />
            <Switch label="Label on left" labelPosition="left" defaultChecked />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="sm · md · lg">
          <div className="flex flex-col gap-4">
            <Switch label="Small" size="sm" defaultChecked />
            <Switch label="Medium" size="md" defaultChecked />
            <Switch label="Large" size="lg" defaultChecked />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function AlertDemo() {
  const [dismissed, setDismissed] = useState(false);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Intents">
        <Frame label="All intents (soft)" align="start">
          <div className="flex flex-col gap-3 w-full max-w-lg">
            {(["info", "success", "warning", "danger", "neutral"] as const).map((i) => (
              <Alert key={i} intent={i} title={i.charAt(0).toUpperCase() + i.slice(1)} variant="soft">
                This is a {i} alert with a short description.
              </Alert>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Variants">
        <Frame label="soft · outline · solid · left-accent" align="start">
          <div className="flex flex-col gap-3 w-full max-w-lg">
            <Alert intent="info" variant="soft" title="Soft">
              Soft appearance with light background.
            </Alert>
            <Alert intent="info" variant="outline" title="Outline">
              Outline border with transparent background.
            </Alert>
            <Alert intent="info" variant="solid" title="Solid">
              Solid fill with high contrast.
            </Alert>
            <Alert intent="info" variant="left-accent" title="Left Accent">
              Left border accent strip.
            </Alert>
            <Alert intent="warning" variant="solid" title="Solid warning">
              Text and icon must stay legible on the light warning background.
            </Alert>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Features">
        <Frame label="Dismissible · with action" align="start">
          <div className="flex flex-col gap-3 w-full max-w-lg">
            {dismissed ? (
              <button
                type="button"
                className="text-body-callout text-patina underline self-start"
                onClick={() => setDismissed(false)}
              >
                Show alert again
              </button>
            ) : (
              <Alert
                intent="warning"
                title="Action required"
                dismissible
                onDismiss={() => setDismissed(true)}
                actions={
                  <Button size="sm" variant="outline" intent="warning">
                    Resolve
                  </Button>
                }
              >
                Your account will be suspended in 3 days.
              </Alert>
            )}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ModernGlassyAlertDemo() {
  return (
    <Frame label="Modern Glassy Alert — glassmorphism, badge opcional e dismiss" noPad>
      <div className="w-full bg-gradient-to-br from-patina/30 via-violet/20 to-kinpaku/30 p-8">
        <ModernGlassyAlert badge="Cuicui" href="#">
          The new alert component is now available! Check it out!
        </ModernGlassyAlert>
      </div>
    </Frame>
  );
}

function SimpleAlertDemo() {
  return (
    <Frame label="Simple Alert — ícone em caixa + título + descrição" align="start">
      <div className="flex w-full max-w-sm flex-col gap-3">
        <SimpleAlert intent="danger" title="Please try again" description="This is the description part" />
        <SimpleAlert intent="success" title="Changes saved" description="Everything is up to date" />
        <SimpleAlert intent="info" title="Heads up" description="A new version is available" />
      </div>
    </Frame>
  );
}

function CardDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="default · outlined · elevated · filled · ghost">
          <div className="flex flex-wrap gap-4 justify-center">
            {(["default", "outlined", "elevated", "filled", "ghost"] as const).map((v) => (
              <Card key={v} variant={v} className="w-36">
                <CardBody>
                  <p className="text-body-callout font-medium text-foreground capitalize">{v}</p>
                  <p className="text-body-caption text-faint mt-1">Card variant</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="With CardHeader / CardBody / CardFooter">
        <Frame label="Full composition">
          <Card className="w-full max-w-sm">
            <CardHeader
              title="Project Alpha"
              description="UI component library"
              badge={
                <Badge intent="success" size="sm">
                  Active
                </Badge>
              }
            />
            <CardBody>
              <p className="text-body-callout text-muted">
                A design system with 150+ components for building product UIs.
              </p>
            </CardBody>
            <CardFooter>
              <Button size="sm" variant="outline">
                Cancel
              </Button>
              <Button size="sm" intent="primary">
                Open
              </Button>
            </CardFooter>
          </Card>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Hoverable / Clickable">
        <Frame label="Interactive cards">
          <div className="flex gap-4">
            <Card hoverable className="w-40">
              <CardBody>
                <p className="text-body-callout font-medium text-foreground">Hoverable</p>
                <p className="text-body-caption text-faint mt-1">Elevates on hover</p>
              </CardBody>
            </Card>
            <Card clickable onClick={() => {}} className="w-40">
              <CardBody>
                <p className="text-body-callout font-medium text-foreground">Clickable</p>
                <p className="text-body-caption text-faint mt-1">Pointer cursor + focus</p>
              </CardBody>
            </Card>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function DynamicSquareBackgroundDemo() {
  return (
    <Frame label="Card de anúncio de feature com fundo animado de tiles">
      <DynamicSquareBackground
        title="New Feature"
        tag="Beta"
        description="Animated tile background behind the content — great for feature announcements."
        buttonText="Learn more"
        buttonHref="#"
      />
    </Frame>
  );
}

function ModernInnerShadowCardDemo() {
  return (
    <Frame label="Card simples com inner shadow (mais visível no dark mode)">
      <ModernInnerShadowCard className="w-full max-w-sm" />
    </Frame>
  );
}

function CodeBlockDemo() {
  const exampleCode = `import { Button } from "@/components/ui/cn/button/Button";

export function Example() {
  async function handleSave() {
    await saveData();
  }

  return (
    <Button intent="primary" onClick={handleSave}>
      Salvar
    </Button>
  );
}`;

  const tsCode = `const greet = (name: string): string => {
  return \`Olá, \${name}!\`;
};

console.log(greet("Mundo"));`;

  return (
    <div className="flex flex-col gap-8">
      <ShowcaseSection title="TSX com filename e linha">
        <Frame label="lang=tsx · filename · showLineNumbers">
          <div className="w-full max-w-2xl">
            <CodeBlock code={exampleCode} language="tsx" filename="Example.tsx" showLineNumbers />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="TypeScript sem filename">
        <Frame label="lang=ts · sem filename · sem linha">
          <div className="w-full max-w-2xl">
            <CodeBlock code={tsCode} language="ts" />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Com maxHeight (scroll)">
        <Frame label="maxHeight=120px">
          <div className="w-full max-w-2xl">
            <CodeBlock code={exampleCode} language="tsx" filename="long-file.tsx" showLineNumbers maxHeight={120} />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Sem header (sem filename/language) — botão de copiar flutuante">
        <Frame label="Copy button revela no hover ou no foco por teclado (Tab)">
          <div className="w-full max-w-2xl">
            <CodeBlock code={tsCode} />
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Multi-arquivo">
        <Frame label="prop files — abas trocando entre arquivos diferentes">
          <div className="w-full max-w-2xl">
            <CodeBlock
              showLineNumbers
              files={[
                { filename: "Button.tsx", language: "tsx", code: exampleCode },
                { filename: "utils.ts", language: "ts", code: tsCode },
                {
                  filename: "styles.css",
                  language: "css",
                  code: `.btn {\n  background: var(--ks-patina);\n  border-radius: var(--radius-sm);\n}`,
                },
              ]}
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function AdvancedCodeBlockDemo() {
  const code = `export const explanations = {
  main: "Real Shiki syntax highlighting",
  detailed: "Theme fixed to github-dark, highlights on mount",
};`;
  return (
    <Frame label="Advanced Code Block — syntax highlighting real via Shiki">
      <div className="w-full max-w-2xl">
        <AdvancedCodeBlock code={code} filename="explanations.ts" language="typescript" />
      </div>
    </Frame>
  );
}

function CodeCardDemo() {
  const code = `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}`;
  return (
    <Frame label="Code Card — linguagem rotacionada na lateral, desloca no hover">
      <CodeCard code={code} language="CSS" />
    </Frame>
  );
}

function CodeSnippetDemo() {
  return (
    <Frame label="Code Snippet — pílula clicável que copia o próprio conteúdo">
      <div className="flex flex-col gap-3">
        <CodeSnippet>npm install kikitocn</CodeSnippet>
        <CodeSnippet>npx kikitocn add code-block</CodeSnippet>
      </div>
    </Frame>
  );
}

function InlineCodeDemo() {
  return (
    <Frame label="Inline Code — trecho de código em meio a texto corrido" align="start">
      <p className="max-w-md text-body-paragraph text-muted">
        This is an example of a code found on <InlineCode>cuicui.day</InlineCode> which you can simply copy and paste
        into your own project using <InlineCode>npx kikitocn add</InlineCode>.
      </p>
    </Frame>
  );
}

function AvatarDemo() {
  const [selected, setSelected] = useState<string | null>("dana");
  const people = [
    { id: "dana", name: "Dana Costa" },
    { id: "kim", name: "Kim Alves" },
    { id: "leo", name: "Leo Prado" },
  ];
  return (
    <div className="flex flex-col">
      {/* absorvido de docs/component-import/animation-backport/PLAN.md (avatar-07.tsx):
          onClick + selected ganham micro-interação de hover/tap (motion) — sem onClick,
          o avatar continua puramente decorativo (<span>), igual antes */}
      <ShowcaseSection title="Selectable (hover/tap animation)">
        <Frame label="Clique pra selecionar — anel de destaque + micro-interação de escala">
          <div className="flex gap-6">
            {people.map((p) => (
              <div key={p.id} className="flex flex-col items-center gap-1.5">
                <Avatar
                  name={p.name}
                  size="lg"
                  onClick={() => setSelected(p.id)}
                  selected={selected === p.id}
                  label={`Selecionar ${p.name}`}
                />
                <span className="text-body-caption text-muted">{p.name.split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="xs · sm · md · lg · xl · 2xl">
          <div className="flex items-end gap-4">
            {(["xs", "sm", "md", "lg", "xl", "2xl"] as const).map((s) => (
              <Avatar key={s} name="Kikito" size={s} />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Variants">
        <Frame label="circle · rounded · square">
          <div className="flex gap-4">
            <Avatar name="CK" size="lg" variant="circle" />
            <Avatar name="CK" size="lg" variant="rounded" />
            <Avatar name="CK" size="lg" variant="square" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Status">
        <Frame label="online · offline · away · busy">
          <div className="flex gap-4">
            {(["online", "offline", "away", "busy"] as const).map((s) => (
              <Avatar key={s} name={s[0].toUpperCase()} size="lg" status={s} />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Fallbacks">
        <Frame label="initials · icon · image">
          <div className="flex gap-4 items-center">
            <Avatar name="João Marcos" size="xl" />
            <Avatar
              icon={
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zm0 12c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z" />
                </svg>
              }
              size="xl"
            />
            <Avatar src="https://i.pravatar.cc/80?img=12" alt="User" size="xl" status="online" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function TooltipDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Placements">
        <Frame label="top · bottom · left · right">
          <div className="flex flex-wrap gap-6 justify-center">
            {(["top", "bottom", "left", "right"] as const).map((p) => (
              <Tooltip key={p} content={`Placement: ${p}`} placement={p}>
                <Button variant="outline" size="sm">
                  {p}
                </Button>
              </Tooltip>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Content">
        <Frame label="Text · rich content">
          <div className="flex gap-6 flex-wrap justify-center">
            <Tooltip content="Simple text tooltip">
              <Badge intent="primary">hover me</Badge>
            </Tooltip>
            <Tooltip
              content={
                <div className="flex flex-col gap-1">
                  <span className="font-semibold text-foreground">Rich tooltip</span>
                  <span className="text-body-caption text-faint">Supports any ReactNode content</span>
                </div>
              }
            >
              <Badge intent="secondary">rich content</Badge>
            </Tooltip>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function PopoverDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="With title, description and footer">
          <Popover
            title="Save changes?"
            description="Your edits will be persisted to the server."
            showClose
            footer={
              <div className="flex gap-2 justify-end">
                <Button size="sm" variant="ghost">
                  Cancel
                </Button>
                <Button size="sm" intent="primary">
                  Save
                </Button>
              </div>
            }
          >
            <Button variant="outline">Open popover</Button>
          </Popover>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Placements">
        <Frame label="top · bottom · left · right">
          <div className="flex gap-4 flex-wrap justify-center">
            {(["top", "bottom", "left", "right"] as const).map((p) => (
              <Popover key={p} title={`Placement: ${p}`} description="Content goes here" placement={p}>
                <Button variant="outline" size="sm">
                  {p}
                </Button>
              </Popover>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

interface HeadlessTableInvoice {
  id: string;
  cliente: string;
  status: "pago" | "pendente" | "atrasado";
  valor: number;
}

const HEADLESS_TABLE_DATA: HeadlessTableInvoice[] = [
  { id: "INV-001", cliente: "Ana Souza", status: "pago", valor: 420 },
  { id: "INV-002", cliente: "Bruno Lima", status: "pendente", valor: 180 },
  { id: "INV-003", cliente: "Carla Mendes", status: "atrasado", valor: 960 },
  { id: "INV-004", cliente: "Diego Alves", status: "pago", valor: 75 },
  { id: "INV-005", cliente: "Elis Farias", status: "pendente", valor: 310 },
  { id: "INV-006", cliente: "Felipe Rocha", status: "pago", valor: 540 },
];

const HEADLESS_TABLE_STATUS_INTENT: Record<HeadlessTableInvoice["status"], "success" | "warning" | "danger"> = {
  pago: "success",
  pendente: "warning",
  atrasado: "danger",
};

function HeadlessTableDemo() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState({});

  const columns: ColumnDef<HeadlessTableInvoice>[] = React.useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
            onChange={() => table.toggleAllPageRowsSelected()}
            aria-label="Selecionar tudo"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onChange={() => row.toggleSelected()}
            aria-label={`Selecionar ${row.original.id}`}
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      { accessorKey: "id", header: "Fatura" },
      { accessorKey: "cliente", header: "Cliente", enableSorting: true },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ getValue }) => {
          const status = getValue<HeadlessTableInvoice["status"]>();
          return <Badge intent={HEADLESS_TABLE_STATUS_INTENT[status]}>{status}</Badge>;
        },
      },
      {
        accessorKey: "valor",
        header: "Valor",
        enableSorting: true,
        meta: { label: "Valor" },
        cell: ({ getValue }) => `R$ ${getValue<number>().toFixed(2)}`,
      },
    ],
    []
  );

  const table = useReactTable({
    data: HEADLESS_TABLE_DATA,
    columns,
    state: { sorting, rowSelection },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 5 } },
  });

  return (
    <div className="flex flex-col">
      <ShowcaseSection title="TanStack Table real — sort, seleção, visibilidade de coluna">
        <Frame label="instância useReactTable() controlada por fora">
          <HeadlessTable
            table={table}
            actionBar={(ids) => (
              <Button size="sm" variant="outline" intent="neutral">
                Exportar {ids.length}
              </Button>
            )}
          />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function HoverCardDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Hover to preview">
          <HoverCard
            content={
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-foreground">Kikito CN</span>
                <span className="text-body-caption text-faint">Design system component library</span>
              </div>
            }
          >
            <Button variant="outline">Hover me</Button>
          </HoverCard>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sides">
        <Frame label="top · bottom · left · right">
          <div className="flex gap-6 flex-wrap justify-center">
            {(["top", "bottom", "left", "right"] as const).map((side) => (
              <HoverCard key={side} side={side} content={<span className="text-body-callout">Side: {side}</span>}>
                <Button variant="outline" size="sm">
                  {side}
                </Button>
              </HoverCard>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function IconBoxDemo() {
  const BoltIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="soft · solid · outline">
          <div className="flex flex-wrap gap-4">
            <IconBox icon={<BoltIcon />} variant="soft" />
            <IconBox icon={<BoltIcon />} variant="solid" />
            <IconBox icon={<BoltIcon />} variant="outline" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents">
        <Frame label="6 intents coloridos + neutral">
          <div className="flex flex-wrap gap-4">
            {(["primary", "secondary", "success", "warning", "danger", "info", "neutral"] as const).map((intent) => (
              <IconBox key={intent} icon={<BoltIcon />} intent={intent} />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="With title and description">
        <Frame label="sm · md · lg" align="start">
          <div className="flex flex-wrap gap-6">
            <IconBox size="sm" icon={<BoltIcon />} intent="success" title="Fast" description="Sub-second loads." />
            <IconBox
              size="md"
              icon={<BoltIcon />}
              intent="info"
              title="Reliable"
              description="99.9% uptime guaranteed."
            />
            <IconBox
              size="lg"
              icon={<BoltIcon />}
              intent="danger"
              title="Secure"
              description="End-to-end encryption."
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ItemDemo() {
  const BellIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
      <path
        d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Notification list (media + actions)">
        <Frame label="default · outline · muted">
          <ItemGroup className="max-w-md">
            <Item variant="outline">
              <ItemMedia variant="icon">
                <BellIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Novo comentário</ItemTitle>
                <ItemDescription>Dana Costa comentou no seu post.</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Badge intent="info" size="sm">
                  Novo
                </Badge>
              </ItemActions>
            </Item>
            <Item variant="muted">
              <ItemMedia variant="image">
                <img src="https://i.pravatar.cc/80?img=12" alt="" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Kim Alves seguiu você</ItemTitle>
                <ItemDescription>Agora vocês estão conectados.</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button size="sm" variant="outline">
                  Seguir de volta
                </Button>
              </ItemActions>
            </Item>
            <Item>
              <ItemMedia variant="icon">
                <BellIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Backup concluído</ItemTitle>
                <ItemDescription>Todos os arquivos foram sincronizados com sucesso.</ItemDescription>
              </ItemContent>
            </Item>
          </ItemGroup>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Densidade (size)">
        <Frame label="default · sm · xs" align="start">
          <div className="flex flex-col gap-6 w-full max-w-md">
            <Item variant="outline" size="default">
              <ItemMedia variant="icon">
                <BellIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Tamanho default</ItemTitle>
                <ItemDescription>Padding e gap padrão.</ItemDescription>
              </ItemContent>
            </Item>
            <Item variant="outline" size="sm">
              <ItemMedia variant="icon">
                <BellIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Tamanho sm</ItemTitle>
                <ItemDescription>Mesma densidade do default.</ItemDescription>
              </ItemContent>
            </Item>
            <Item variant="outline" size="xs">
              <ItemMedia variant="icon">
                <BellIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Tamanho xs</ItemTitle>
                <ItemDescription>Mais compacto — descrição encolhe pra caption.</ItemDescription>
              </ItemContent>
            </Item>
          </div>
        </Frame>
      </ShowcaseSection>

      <ShowcaseSection title="Grupo com separador">
        <Frame label="ItemGroup + ItemSeparator" align="start">
          <ItemGroup className="max-w-md">
            <Item>
              <ItemMedia variant="image">
                <img src="https://i.pravatar.cc/80?img=32" alt="" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Leo Prado</ItemTitle>
                <ItemDescription>leo@kikito.com</ItemDescription>
              </ItemContent>
            </Item>
            <ItemSeparator />
            <Item>
              <ItemMedia variant="image">
                <img src="https://i.pravatar.cc/80?img=45" alt="" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Dana Costa</ItemTitle>
                <ItemDescription>dana@kikito.com</ItemDescription>
              </ItemContent>
            </Item>
          </ItemGroup>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function TabsDemo() {
  const [activeTab, setActiveTab] = useState("overview");
  const items = [
    { value: "overview", label: "Overview" },
    { value: "settings", label: "Settings" },
    { value: "billing", label: "Billing" },
    { value: "disabled", label: "Disabled", disabled: true },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        {(["line", "pill", "card", "enclosed"] as const).map((v) => (
          <Frame key={v} label={v} align="start">
            <div className="w-full">
              <Tabs items={items} variant={v} defaultValue="overview" />
            </div>
          </Frame>
        ))}
      </ShowcaseSection>
      <ShowcaseSection title="With TabPanel content">
        <Frame label="Controlled with panels" align="start">
          <div className="w-full max-w-lg">
            <Tabs items={items} value={activeTab} onChange={setActiveTab} />
            <div className="mt-4">
              <TabPanel value="overview" activeTab={activeTab}>
                <p className="text-body-callout text-muted">Overview content goes here.</p>
              </TabPanel>
              <TabPanel value="settings" activeTab={activeTab}>
                <p className="text-body-callout text-muted">Settings panel content.</p>
              </TabPanel>
              <TabPanel value="billing" activeTab={activeTab}>
                <p className="text-body-callout text-muted">Billing information panel.</p>
              </TabPanel>
            </div>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Alignment">
        <Frame label="start · center · end · stretch" align="start">
          <div className="flex flex-col gap-4 w-full">
            {(["start", "center", "end", "stretch"] as const).map((a) => (
              <Tabs key={a} items={items.slice(0, 3)} align={a} defaultValue="overview" />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ProgressDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Intents">
        <Frame label="All intents" align="start">
          <div className="flex flex-col gap-4 w-full max-w-md">
            {(["primary", "info", "success", "warning", "danger"] as const).map((i) => (
              <Progress key={i} value={65} intent={i} label={i} showValue />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="xs · sm · md · lg" align="start">
          <div className="flex flex-col gap-4 w-full max-w-md">
            <Progress value={40} size="xs" label="xs" />
            <Progress value={60} size="sm" label="sm" />
            <Progress value={75} size="md" label="md" />
            <Progress value={90} size="lg" label="lg" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="States">
        <Frame label="Indeterminate · animated" align="start">
          <div className="flex flex-col gap-4 w-full max-w-md">
            <Progress label="Indeterminate" />
            <Progress value={55} animated label="Animated stripes" intent="success" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Loading fake">
        <Frame label='mode="fake" — auto-incrementa com jitter, nunca fecha sozinho' align="start">
          <div className="w-full max-w-md">
            <Progress
              mode="fake"
              showValue
              messages={["Preparando upload…", "Enviando arquivo…", "Processando…", "Quase lá…"]}
            />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SpinnerDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Sizes">
        <Frame label="xs · sm · md · lg · xl">
          <div className="flex items-end gap-6">
            {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
              <Spinner key={s} size={s} />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents">
        <Frame label="primary · secondary · neutral">
          <div className="flex gap-6">
            <Spinner intent="primary" size="lg" />
            <Spinner intent="secondary" size="lg" />
            <Spinner intent="neutral" size="lg" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Variants">
        <Frame label='variant="orbital" — pulsing core + orbiting satellite'>
          <div className="flex items-end gap-6">
            <Spinner variant="orbital" size="lg" intent="primary" />
            <Spinner variant="orbital" size="lg" intent="secondary" />
            <Spinner variant="orbital" size="xl" intent="neutral" />
          </div>
        </Frame>
        <Frame label='variant="bounce-dots" / "slide-dots" — adaptado da Aceternity UI'>
          <div className="flex items-end gap-10">
            <Spinner variant="bounce-dots" size="lg" intent="primary" />
            <Spinner variant="slide-dots" size="lg" intent="secondary" />
          </div>
        </Frame>
        <Frame label='variant="morph-arrow" — seta se preenchendo em loop'>
          <div className="flex items-end gap-6">
            <Spinner variant="morph-arrow" size="lg" intent="primary" />
            <Spinner variant="morph-arrow" size="xl" intent="neutral" />
          </div>
        </Frame>
        <Frame label='variant="shimmer-text" / "pulse-text" — o texto É o indicador'>
          <div className="flex flex-col items-center gap-6">
            <Spinner variant="shimmer-text" size="lg" text="Carregando..." />
            <Spinner variant="pulse-text" size="lg" text="Carregando..." />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SpinnerLoaderDemo() {
  return (
    <Frame label="Anel giratório simples — tamanho e intent configuráveis">
      <div className="flex items-end gap-6">
        <SpinnerLoader size={28} intent="primary" />
        <SpinnerLoader size={40} intent="secondary" />
        <SpinnerLoader size={40} intent="neutral" />
      </div>
    </Frame>
  );
}

function ThreeDotSimpleLoaderDemo() {
  return (
    <Frame label="3 dots saltando em sequência escalonada">
      <div className="flex items-end gap-6">
        <ThreeDotSimpleLoader size={20} intent="primary" />
        <ThreeDotSimpleLoader size={28} intent="secondary" />
      </div>
    </Frame>
  );
}

function SkeletonDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Shapes">
        <Frame label="default · rounded · circle · pill" align="start">
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Skeleton height={16} shape="default" />
            <Skeleton height={16} shape="rounded" />
            <Skeleton width={48} height={48} shape="circle" />
            <Skeleton height={24} shape="pill" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Content skeleton">
        <Frame label="Profile card loading state" align="start">
          <div className="flex gap-3 w-full max-w-xs">
            <Skeleton width={48} height={48} shape="circle" />
            <div className="flex-1 flex flex-col gap-2">
              <Skeleton height={12} width="70%" shape="rounded" />
              <Skeleton height={10} width="50%" shape="rounded" />
              <Skeleton height={10} width="90%" shape="rounded" />
            </div>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ClassicPulseSkeletonDemo() {
  return (
    <Frame label="Preset avatar + linhas de texto, composto em cima do Skeleton" align="start">
      <ClassicPulseSkeleton />
    </Frame>
  );
}

function SkeletonShinyGradientDemo() {
  return (
    <Frame label="Varredura de brilho horizontal/vertical" align="start">
      <div className="flex flex-col gap-4 w-full max-w-xs">
        <SkeletonShinyGradient orientation="horizontal" className="h-4 w-full" />
        <SkeletonShinyGradient orientation="vertical" className="h-24 w-24" />
      </div>
    </Frame>
  );
}

function AccordionDemo() {
  const items = [
    {
      value: "install",
      label: "How to install?",
      children: (
        <p className="text-body-callout text-muted">
          Copy the component file into your project and import it. No external dependencies required.
        </p>
      ),
    },
    {
      value: "customize",
      label: "Can I customize the styles?",
      children: (
        <p className="text-body-callout text-muted">
          Yes — all components use Tailwind CSS with design tokens. Override via className or CSS variables.
        </p>
      ),
    },
    {
      value: "typescript",
      label: "TypeScript support?",
      children: (
        <p className="text-body-callout text-muted">
          Full TypeScript support with exported prop types for every component.
        </p>
      ),
    },
    {
      value: "disabled",
      label: "Disabled item",
      disabled: true,
      children: <p>Not reachable</p>,
    },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variants">
        <Frame label="default" align="start">
          <div className="w-full max-w-md">
            <Accordion items={items} defaultValue="install" />
          </div>
        </Frame>
        <Frame label="separated" align="start">
          <div className="w-full max-w-md">
            <Accordion items={items} variant="separated" defaultValue="customize" />
          </div>
        </Frame>
        <Frame label="ghost" align="start">
          <div className="w-full max-w-md">
            <Accordion items={items} variant="ghost" defaultValue="typescript" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Multiple">
        <Frame label="multiple=true — all panels can be open" align="start">
          <div className="w-full max-w-md">
            <Accordion items={items.slice(0, 3)} multiple defaultValue={["install", "customize"]} />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  const [sizeOpen, setSizeOpen] = useState<"sm" | "md" | "lg" | "xl" | "full" | null>(null);
  const [entryOpen, setEntryOpen] = useState<"scale" | "top" | "bottom" | "left" | "right" | null>(null);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Modal with title, body and footer">
          <div className="flex flex-col gap-4 items-center">
            <Button intent="primary" onClick={() => setOpen(true)}>
              Open modal
            </Button>
            <Modal
              open={open}
              onClose={() => setOpen(false)}
              title="Confirm deletion"
              description="This action cannot be undone."
            >
              <ModalBody>
                <p className="text-body-callout text-muted">
                  Are you sure you want to delete this item? All associated data will be permanently removed.
                </p>
              </ModalBody>
              <ModalFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button intent="danger" onClick={() => setOpen(false)}>
                  Delete
                </Button>
              </ModalFooter>
            </Modal>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="sm · md · lg · xl">
          <div className="flex flex-wrap gap-3 justify-center">
            {(["sm", "md", "lg", "xl"] as const).map((s) => (
              <Button key={s} variant="outline" size="sm" onClick={() => setSizeOpen(s)}>
                {s}
              </Button>
            ))}
            {sizeOpen && (
              <Modal open={true} onClose={() => setSizeOpen(null)} size={sizeOpen} title={`Size: ${sizeOpen}`}>
                <ModalBody>
                  <p className="text-body-callout text-muted">Modal with size=&quot;{sizeOpen}&quot;</p>
                </ModalBody>
                <ModalFooter>
                  <Button variant="outline" onClick={() => setSizeOpen(null)}>
                    Close
                  </Button>
                </ModalFooter>
              </Modal>
            )}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Entry direction">
        <Frame label="entryDirection — scale (default) · top · bottom · left · right">
          <div className="flex flex-wrap gap-3 justify-center">
            {(["scale", "top", "bottom", "left", "right"] as const).map((d) => (
              <Button key={d} variant="outline" size="sm" onClick={() => setEntryOpen(d)}>
                {d}
              </Button>
            ))}
            {entryOpen && (
              <Modal
                open={true}
                onClose={() => setEntryOpen(null)}
                entryDirection={entryOpen}
                title={`entryDirection="${entryOpen}"`}
              >
                <ModalBody>
                  <p className="text-body-callout text-muted">Entering from &quot;{entryOpen}&quot;.</p>
                </ModalBody>
                <ModalFooter>
                  <Button variant="outline" onClick={() => setEntryOpen(null)}>
                    Close
                  </Button>
                </ModalFooter>
              </Modal>
            )}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SeparatorDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Horizontal">
        <Frame label="solid · dashed · dotted" align="start">
          <div className="flex flex-col w-full max-w-md gap-0">
            <p className="text-body-callout text-foreground">Section above</p>
            <Separator variant="solid" />
            <p className="text-body-callout text-foreground">Section above</p>
            <Separator variant="dashed" />
            <p className="text-body-callout text-foreground">Section above</p>
            <Separator variant="dotted" />
            <p className="text-body-callout text-foreground">Section below</p>
          </div>
        </Frame>
        <Frame label="With label" align="start">
          <div className="w-full max-w-md">
            <Separator label="OR" />
            <Separator label={<Badge size="sm">New</Badge>} />
            <Separator label="Start" labelAlign="start" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Vertical">
        <Frame label="Inline vertical separator">
          <div className="flex items-center h-8 gap-3">
            <span className="text-body-callout text-foreground">Left</span>
            <Separator orientation="vertical" />
            <span className="text-body-callout text-foreground">Right</span>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SliderDemo() {
  const [val, setVal] = useState(50);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Controlled">
        <Frame label="With label and value" align="start">
          <div className="w-full max-w-md">
            <Slider label="Volume" value={val} onChange={setVal} showValue />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents">
        <Frame label="All intents" align="start">
          <div className="flex flex-col gap-5 w-full max-w-md">
            {(["primary", "info", "success", "warning", "danger"] as const).map((i) => (
              <Slider key={i} label={i} defaultValue={60} intent={i} showValue />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="With marks">
        <Frame label="Step marks" align="start">
          <div className="w-full max-w-md">
            <Slider
              label="Quality"
              defaultValue={50}
              min={0}
              max={100}
              step={25}
              marks={[
                { value: 0, label: "Low" },
                { value: 25, label: "Fair" },
                { value: 50, label: "Good" },
                { value: 75, label: "High" },
                { value: 100, label: "Max" },
              ]}
              showValue
            />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Preview on hover">
        <Frame label="previewOnHover — highlights where the value would land before clicking" align="start">
          <div className="w-full max-w-md">
            <Slider label="Temperature" defaultValue={30} intent="warning" previewOnHover showValue />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ElasticSliderDemo() {
  const [val, setVal] = useState(50);
  return (
    <Frame label="Elastic Slider — arrasta além da borda pra esticar o trilho">
      <ElasticSlider value={val} onChange={setVal} label="Volume" />
    </Frame>
  );
}

function SimpleModernSliderDemo() {
  const [val, setVal] = useState(20);
  return (
    <Frame label="Simple Modern Slider — range nativo com rótulo flutuante" align="start">
      <div className="w-full max-w-md">
        <SimpleModernSlider value={val} onChange={setVal} max={100} />
      </div>
    </Frame>
  );
}

function RangeSliderDemo() {
  const [range, setRange] = useState<[number, number]>([20, 80]);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Price range selector" align="start">
          <div className="w-full max-w-md flex flex-col gap-4">
            <RangeSlider
              label="Price range"
              value={range}
              onChange={setRange}
              formatValue={(v) => `$${v}`}
              showValues
            />
            <p className="text-body-caption text-faint">
              Selected: ${range[0]} — ${range[1]}
            </p>
          </div>
        </Frame>
        <Frame label="Disabled" align="start">
          <div className="w-full max-w-md">
            <RangeSlider label="Disabled" defaultValue={[30, 70]} disabled />
          </div>
        </Frame>
        {/* size/intent eram props reais (herdadas de SliderCommon) nunca lidas pelo
            modo range — nenhuma demo passava nenhum dos dois, por isso passou
            despercebido até agora. Instância nova exercitando ambos. */}
        <Frame label="size='lg' + intent='danger'" align="start">
          <div className="w-full max-w-md">
            <RangeSlider label="Danger, large" defaultValue={[40, 60]} size="lg" intent="danger" showValues />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ToggleDemo() {
  const [bold, setBold] = useState(false);
  const [fav, setFav] = useState(false);
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Standalone (aria-label)">
        <Frame label="favoritar — icon-only">
          <Toggle pressed={fav} onPressedChange={setFav} variant="outline" intent="warning" aria-label="Favoritar">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={fav ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </Toggle>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Variants">
        <Frame label="outline · solid · ghost">
          <div className="flex gap-(--spacing-sm)">
            {(["outline", "solid", "ghost"] as const).map((v) => (
              <Toggle key={v} variant={v} pressed={bold} onPressedChange={setBold}>
                <strong>B</strong>
              </Toggle>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Intents (pressed)">
        <Frame label="cor quando pressionado">
          <div className="flex flex-wrap gap-(--spacing-sm)">
            {(["primary", "secondary", "success", "warning", "danger", "info", "neutral"] as const).map((intent) => (
              <Toggle key={intent} variant="solid" intent={intent} defaultPressed>
                {intent}
              </Toggle>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="sm · md · lg">
          <div className="flex items-center gap-(--spacing-sm)">
            {(["sm", "md", "lg"] as const).map((size) => (
              <Toggle key={size} size={size} defaultPressed>
                {size}
              </Toggle>
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Disabled">
        <Frame label="pressed · unpressed">
          <div className="flex gap-(--spacing-sm)">
            <Toggle disabled>off</Toggle>
            <Toggle disabled defaultPressed>
              on
            </Toggle>
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function ToggleGroupDemo() {
  const [single, setSingle] = useState<string | string[]>("bold");
  const [multi, setMulti] = useState<string | string[]>(["bold", "italic"]);
  const items = [
    { value: "bold", label: <strong>B</strong> },
    { value: "italic", label: <em>I</em> },
    { value: "underline", label: <span style={{ textDecoration: "underline" }}>U</span> },
    { value: "strike", label: <span style={{ textDecoration: "line-through" }}>S</span> },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Type">
        <Frame label="single · multiple">
          <div className="flex flex-col gap-4">
            <ToggleGroup items={items} type="single" value={single} onChange={setSingle} />
            <ToggleGroup items={items} type="multiple" value={multi} onChange={setMulti} />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Variants">
        <Frame label="outline · solid · ghost">
          <div className="flex flex-col gap-4">
            {(["outline", "solid", "ghost"] as const).map((v) => (
              <ToggleGroup key={v} items={items} variant={v} defaultValue="bold" />
            ))}
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function SegmentedControlDemo() {
  const [view, setView] = useState("list");
  const options = [
    { value: "list", label: "List" },
    { value: "grid", label: "Grid" },
    { value: "table", label: "Table" },
  ];
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Default">
        <Frame label="Controlled segmented control">
          <div className="flex flex-col items-center gap-4">
            <SegmentedControl options={options} value={view} onChange={setView} />
            <p className="text-body-caption text-faint">Active: {view}</p>
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Sizes">
        <Frame label="sm · md · lg">
          <div className="flex flex-col gap-4 items-start">
            <SegmentedControl options={options} size="sm" defaultValue="list" />
            <SegmentedControl options={options} size="md" defaultValue="grid" />
            <SegmentedControl options={options} size="lg" defaultValue="table" />
          </div>
        </Frame>
      </ShowcaseSection>
      <ShowcaseSection title="Full width">
        <Frame label="stretch" align="start">
          <div className="w-full max-w-sm">
            <SegmentedControl options={options} fullWidth defaultValue="list" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

/* ── Super-component demos (variant-aware: switch on ?type / ?effect) ── */

function ChartDemo() {
  const params = useSearchParams();
  const type = (params.get("type") as ChartType) || "line";

  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const lineSeries = [
    { label: "Revenue", data: [30, 52, 45, 70, 60, 88, 75], color: "var(--ks-primary)" },
    { label: "Costs", data: [20, 28, 35, 40, 38, 50, 42], color: "var(--ks-danger)" },
  ];
  const barData = [
    { label: "Jan", value: 42 },
    { label: "Feb", value: 68 },
    { label: "Mar", value: 55 },
    { label: "Apr", value: 91 },
    { label: "May", value: 73 },
    { label: "Jun", value: 84 },
  ];
  const areaData = [
    { label: "Jan", users: 1200, sessions: 3400 },
    { label: "Feb", users: 1800, sessions: 4100 },
    { label: "Mar", users: 1600, sessions: 3800 },
    { label: "Apr", users: 2400, sessions: 5200 },
    { label: "May", users: 2100, sessions: 4800 },
    { label: "Jun", users: 3000, sessions: 6500 },
  ];
  const areaSeries = [
    { key: "users", label: "Users" },
    { key: "sessions", label: "Sessions" },
  ];
  const donutSegs = [
    { label: "React", value: 40 },
    { label: "Vue", value: 25 },
    { label: "Angular", value: 20 },
    { label: "Svelte", value: 10 },
    { label: "Other", value: 5 },
  ];
  const radarAxes = [
    { label: "Speed" },
    { label: "Power" },
    { label: "Range" },
    { label: "Defense" },
    { label: "Agility" },
  ];
  const radarSeries = [{ label: "Hero", data: [80, 65, 70, 55, 90], color: "var(--ks-primary)" }];
  const funnelStages = [
    { label: "Visits", value: 1000 },
    { label: "Signups", value: 620 },
    { label: "Active", value: 320 },
    { label: "Paid", value: 120 },
  ];
  const spark = [12, 24, 18, 36, 28, 42, 38, 55, 48, 60];

  let chart: React.ReactNode;
  switch (type) {
    case "area":
      chart = <AreaChart data={areaData} series={areaSeries} height={240} showTooltip showLegend />;
      break;
    case "bar":
      chart = <Chart type="bar" data={barData} height={220} animate />;
      break;
    case "donut":
      chart = (
        <Chart type="donut" segments={donutSegs} size={180} centerValue="100" centerLabel="responses" showLegend />
      );
      break;
    case "radar":
      chart = <Chart type="radar" axes={radarAxes} series={radarSeries} size={240} showLegend />;
      break;
    case "funnel":
      chart = <Chart type="funnel" stages={funnelStages} showPercent showConversion height={240} />;
      break;
    case "sparkline":
      chart = (
        <Chart type="sparkline" sparklineType="area" data={spark} width={220} height={64} color="var(--ks-primary)" />
      );
      break;
    default:
      chart = <Chart type="line" series={lineSeries} labels={labels} height={220} />;
  }

  return <Frame label={`Chart — type="${type}" · selecione a variante acima`}>{chart}</Frame>;
}

function TextEffectDemo() {
  const params = useSearchParams();
  const effect = (params.get("effect") as TextEffectType) || "typewriter";

  let el: React.ReactNode;
  switch (effect) {
    case "morph":
      el = (
        <TextEffect
          effect="morph"
          words={["Design", "Develop", "Deploy", "Delight"]}
          className="text-heading-03 font-bold text-foreground"
        />
      );
      break;
    case "gradient":
      el = (
        <TextEffect
          effect="gradient"
          from="var(--ks-primary)"
          to="var(--ks-kinpaku)"
          animate
          as="span"
          className="text-heading-02 font-bold"
        >
          Kikito Design System
        </TextEffect>
      );
      break;
    case "number":
      el = (
        <TextEffect
          effect="number"
          value={1234567}
          className="text-heading-02 font-bold text-foreground tabular-nums"
        />
      );
      break;
    default:
      el = (
        <TextEffect
          effect="typewriter"
          texts={["Build fast.", "Ship faster.", "Iterate always."]}
          className="text-heading-03 font-semibold text-foreground"
        />
      );
  }

  return <Frame label={`Text Effect — effect="${effect}" · selecione a variante acima`}>{el}</Frame>;
}

function DarkGradientBackgroundDemo() {
  return (
    <Frame label="Backdrop escuro com feixes diagonais e textura de grão" noPad>
      <DarkGradientBackground className="min-h-0 h-80 flex items-center justify-center rounded-(--radius-lg)">
        <div className="text-center px-(--spacing-lg)">
          <h2 className="text-heading-04 font-bold text-white">Build something great</h2>
          <p className="text-body-paragraph text-white/70 mt-(--spacing-sm) max-w-md">
            Um backdrop atmosférico pra seções de hero e landing pages.
          </p>
        </div>
      </DarkGradientBackground>
    </Frame>
  );
}

function WarpBackgroundDemo() {
  return (
    <Frame label="Grade 3D com feixes de luz subindo pelas 4 bordas" noPad>
      <div className="flex items-center justify-center p-12">
        <WarpBackground beamsPerSide={3} className="bg-canvas">
          <Card className="w-80">
            <CardBody>
              <p className="text-body-title font-semibold text-foreground">Parabéns pela promoção!</p>
              <p className="text-body-callout text-muted mt-(--spacing-xs)">
                Seu trabalho duro valeu a pena. Estamos animados em ver você dar esse próximo passo.
              </p>
            </CardBody>
          </Card>
        </WarpBackground>
      </div>
    </Frame>
  );
}

function BalloonBackgroundDemo() {
  return (
    <Frame label="Balões sobem e estouram em partículas perto do cursor" noPad>
      <BalloonBackground balloonCount={22} height={420} className="rounded-(--radius-lg)">
        <div className="flex h-full items-center justify-center">
          <p className="text-body-title font-semibold text-white/90">Mova o mouse pelos balões 🎈</p>
        </div>
      </BalloonBackground>
    </Frame>
  );
}

// ── Hooks ──────────────────────────────────────────────────────────────
function UseCopyToClipboardDemo() {
  const { copyToClipboard, isCopied } = useCopyToClipboard();
  return (
    <Frame label="useCopyToClipboard — isCopied volta a false sozinho após 2s">
      <div className="flex items-center gap-3">
        <code className="rounded-(--radius-sm) bg-raised px-2 py-1 text-body-callout text-foreground">
          npx kikitocn add use-copy-to-clipboard
        </code>
        <button
          type="button"
          onClick={() => copyToClipboard("npx kikitocn add use-copy-to-clipboard")}
          className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
        >
          {isCopied ? "Copiado!" : "Copiar"}
        </button>
      </div>
    </Frame>
  );
}

function UseDebounceDemo() {
  const [text, setText] = useState("");
  const debounced = useDebounce(text, 500);
  return (
    <Frame label="useDebounce — o valor de baixo só acompanha 500ms após você parar de digitar">
      <div className="flex flex-col gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Digite aqui…"
          className="rounded-(--radius-sm) border border-rule bg-base px-3 py-2 text-body-paragraph text-foreground"
        />
        <p className="text-body-callout text-muted">
          imediato: <span className="text-foreground">{text || "—"}</span>
        </p>
        <p className="text-body-callout text-muted">
          debounced: <span className="text-patina">{debounced || "—"}</span>
        </p>
      </div>
    </Frame>
  );
}

function UseIsomorphicLayoutEffectDemo() {
  const [w, setW] = useState<number | null>(null);
  useIsomorphicLayoutEffect(() => {
    setW(window.innerWidth);
  }, []);
  return (
    <Frame label="useIsomorphicLayoutEffect — roda antes da pintura no client, sem warning de SSR no server">
      <p className="text-body-callout text-muted">
        Largura medida antes da primeira pintura: <span className="text-foreground">{w ?? "—"}px</span>
      </p>
    </Frame>
  );
}

function UseWindowSizeDemo() {
  const { width, height } = useWindowSize();
  return (
    <Frame label="useWindowSize — redimensione a janela; atualiza com debounce">
      <p className="text-heading-05 text-foreground">
        {width} × {height}
      </p>
    </Frame>
  );
}

// ── Hooks — batch 01 (APIs do browser) ─────────────────────────────────
function HookStat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-rule py-1 last:border-0">
      <span className="text-body-caption text-faint">{label}</span>
      <span className="text-body-callout text-foreground">{value}</span>
    </div>
  );
}

function UseBatteryDemo() {
  const b = useBattery();
  return (
    <Frame label="useBattery — Battery Status API (não suportada em todo browser)">
      {b.isSupported ? (
        <div className="w-full max-w-xs">
          <HookStat label="nível" value={b.level != null ? `${Math.round(b.level * 100)}%` : "—"} />
          <HookStat label="carregando" value={b.isCharging == null ? "—" : b.isCharging ? "sim" : "não"} />
          <HookStat label="carregada." value={b.isLoading ? "carregando…" : "pronto"} />
        </div>
      ) : (
        <p className="text-body-callout text-muted">Battery Status API não suportada neste browser.</p>
      )}
    </Frame>
  );
}

function UseBluetoothDemo() {
  const { isSupported } = useBluetooth();
  return (
    <Frame label="useBluetooth — parear via Web Bluetooth (Chromium, contexto seguro)">
      <p className="text-body-callout text-muted">
        Web Bluetooth suportada: <span className="text-foreground">{isSupported ? "sim" : "não"}</span>. O pareamento
        abre o seletor nativo do browser (exige gesto do usuário) — não disparado no showcase.
      </p>
    </Frame>
  );
}

function GeolocationLive() {
  const { data, error, isLoading } = useGeolocation();
  if (error) return <p className="text-body-callout text-danger">{error.message}</p>;
  if (isLoading) return <p className="text-body-callout text-muted">Aguardando permissão / posição…</p>;
  return (
    <div className="w-full max-w-xs">
      <HookStat label="latitude" value={data?.latitude.toFixed(4) ?? "—"} />
      <HookStat label="longitude" value={data?.longitude.toFixed(4) ?? "—"} />
      <HookStat label="precisão" value={data ? `${Math.round(data.accuracy)}m` : "—"} />
    </div>
  );
}

function UseGeolocationDemo() {
  // O hook pede permissão no mount — só montamos após clique (evita o prompt
  // ao abrir a página e o erro de permissions-policy em iframe/sandbox).
  const [armed, setArmed] = useState(false);
  return (
    <Frame label="useGeolocation — pede permissão; watch contínuo">
      {armed ? (
        <GeolocationLive />
      ) : (
        <button
          type="button"
          onClick={() => setArmed(true)}
          className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
        >
          Pedir minha localização
        </button>
      )}
    </Frame>
  );
}

function UseNetworkStatusDemo() {
  const net = useNetworkStatus();
  return (
    <Frame label="useNetworkStatus — online + navigator.connection">
      <div className="w-full max-w-xs">
        <HookStat label="online" value={net.online ? "sim" : "não"} />
        <HookStat label="effectiveType" value={net.effectiveType ?? "—"} />
        <HookStat label="downlink" value={net.downlink != null ? `${net.downlink} Mb/s` : "—"} />
        <HookStat label="rtt" value={net.rtt != null ? `${net.rtt} ms` : "—"} />
        <HookStat label="saveData" value={net.saveData == null ? "—" : net.saveData ? "sim" : "não"} />
      </div>
    </Frame>
  );
}

function UseOnlineStatusDemo() {
  const online = useOnlineStatus();
  return (
    <Frame label="useOnlineStatus — desligue o wi-fi pra ver mudar">
      <p className="text-heading-05" style={{ color: online ? "var(--ks-success)" : "var(--ks-danger)" }}>
        {online ? "online" : "offline"}
      </p>
    </Frame>
  );
}

function UseMemoryDemo() {
  const { isSupported, memory } = useMemory({ immediate: true, interval: 1000 });
  const mb = (n?: number) => (n != null ? `${(n / 1024 / 1024).toFixed(1)} MB` : "—");
  return (
    <Frame label="useMemory — performance.memory (só Chromium), amostra a cada 1s">
      {isSupported ? (
        <div className="w-full max-w-xs">
          <HookStat label="heap usado" value={mb(memory?.usedJSHeapSize)} />
          <HookStat label="heap total" value={mb(memory?.totalJSHeapSize)} />
          <HookStat label="limite" value={mb(memory?.jsHeapSizeLimit)} />
        </div>
      ) : (
        <p className="text-body-callout text-muted">performance.memory não disponível neste browser.</p>
      )}
    </Frame>
  );
}

function UseVideoDemo() {
  const ref = useRef<HTMLVideoElement | null>(null);
  const v = useVideo(ref);
  return (
    <Frame label="useVideo — controle de um <video> por ref" noPad>
      <div className="flex flex-col gap-3 p-(--spacing-lg)">
        <video
          ref={ref}
          className="w-full max-w-md rounded-(--radius-lg)"
          src="https://www.w3schools.com/html/mov_bbb.mp4"
          playsInline
          muted
        >
          <track kind="captions" />
        </video>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={v.togglePause}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
          >
            {v.isPaused ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => v.back(5)}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
          >
            −5s
          </button>
          <button
            type="button"
            onClick={() => v.forward(5)}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
          >
            +5s
          </button>
          <button
            type="button"
            onClick={v.toggleMute}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
          >
            {v.isMuted ? "Unmute" : "Mute"}
          </button>
        </div>
        <p className="text-body-caption text-faint">
          t = {v.currentTime.toFixed(1)}s · vol = {Math.round(v.currentVolume)}%
        </p>
      </div>
    </Frame>
  );
}

function UseSpeechSynthesisDemo() {
  const { speak, cancel, speaking, supported } = useSpeechSynthesis();
  return (
    <Frame label="useSpeechSynthesis — Web Speech API">
      {supported ? (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speak({ text: "Kikito CN — biblioteca de componentes", rate: 1, pitch: 1 })}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
          >
            {speaking ? "Falando…" : "Falar"}
          </button>
          <button
            type="button"
            onClick={cancel}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
          >
            Parar
          </button>
        </div>
      ) : (
        <p className="text-body-callout text-muted">Web Speech API não suportada neste browser.</p>
      )}
    </Frame>
  );
}

// ── Hooks — batch 02 (DOM / eventos) ──────────────────────────────────
function UseClickOutsideDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  useOnClickOutside(ref, () => setCount((c) => c + 1));
  return (
    <Frame label="useOnClickOutside — clique fora da caixa">
      <div className="flex flex-col items-center gap-3">
        <div
          ref={ref}
          className="rounded-(--radius-md) border border-rule bg-raised px-6 py-4 text-body-callout text-foreground"
        >
          clique DENTRO — nada acontece
        </div>
        <p className="text-body-caption text-faint">cliques fora detectados: {count}</p>
      </div>
    </Frame>
  );
}

function UseEventListenerDemo() {
  const [key, setKey] = useState("—");
  useEventListener("keydown", (e) => setKey((e as KeyboardEvent).key));
  return (
    <Frame label="useEventListener — aperte uma tecla (listener no window)">
      <p className="text-heading-05 text-foreground">
        última tecla: <span className="text-patina">{key}</span>
      </p>
    </Frame>
  );
}

function UseEventCallbackDemo() {
  const [n, setN] = useState(0);
  // identidade estável: a função nunca muda entre renders, mas lê o `n` atual
  const inc = useEventCallback(() => setN((v) => v + 1));
  return (
    <Frame label="useEventCallback — função com identidade estável que lê o estado atual">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={inc}
          className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
        >
          +1
        </button>
        <span className="text-body-callout text-foreground">n = {n}</span>
      </div>
    </Frame>
  );
}

function UseKeyPressDemo() {
  const [hits, setHits] = useState(0);
  useKeyPress({
    keyPressItems: [{ keys: ["Meta", "KeyK"], event: () => setHits((h) => h + 1) }],
  });
  return (
    <Frame label="useKeyPress — aperte ⌘/Ctrl + K">
      <p className="text-body-callout text-muted">
        combinação disparada: <span className="text-foreground">{hits}×</span>
      </p>
    </Frame>
  );
}

function UseKonamiCodeDemo() {
  const [unlocked, setUnlocked] = useState(false);
  const seq = useKonamiCode(["KeyK", "KeyI"], () => setUnlocked(true));
  return (
    <Frame label='useKonamiCode — digite "k" e depois "i"'>
      <div className="flex flex-col gap-1">
        <p className="text-body-callout text-muted">
          sequência: <span className="text-foreground">{seq.join(" ") || "—"}</span>
        </p>
        <p className="text-body-callout" style={{ color: unlocked ? "var(--ks-success)" : "var(--ks-faint)" }}>
          {unlocked ? "🎉 desbloqueado" : "bloqueado"}
        </p>
      </div>
    </Frame>
  );
}

function UseInViewDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0.5 });
  return (
    <Frame label="useInView — role o Frame até a marca aparecer" noPad>
      <div className="h-64 overflow-y-auto p-(--spacing-lg)">
        <div className="h-72" />
        <div
          ref={ref}
          className="rounded-(--radius-md) border border-rule px-4 py-6 text-center text-body-callout"
          style={{ color: inView ? "var(--ks-success)" : "var(--ks-muted)" }}
        >
          {inView ? "visível (≥50%)" : "role até aqui…"}
        </div>
        <div className="h-72" />
      </div>
    </Frame>
  );
}

function UseMeasureDemo() {
  const [ref, { width, height }] = useMeasure();
  return (
    <Frame label="useMeasure — arraste o canto pra redimensionar">
      <div
        ref={ref}
        className="min-h-24 min-w-40 resize overflow-auto rounded-(--radius-md) border border-rule bg-raised p-3 text-body-callout text-foreground"
      >
        {width != null ? `${Math.round(width)} × ${Math.round(height ?? 0)} px` : "—"}
      </div>
    </Frame>
  );
}

function UseMouseDemo() {
  const [state, ref] = useMouse();
  return (
    <Frame label="useMouse — mova o mouse sobre a caixa" noPad>
      <div ref={ref} className="relative h-40 w-full overflow-hidden bg-graphite-2" style={{ cursor: "crosshair" }}>
        {state.elementX != null && (
          <div
            className="absolute size-3 rounded-(--radius-pill) bg-patina"
            style={{ left: state.elementX - 6, top: (state.elementY ?? 0) - 6 }}
          />
        )}
        <span className="absolute bottom-2 left-2 text-body-caption text-faint">
          x {state.elementX != null ? Math.round(state.elementX) : "—"} · y{" "}
          {state.elementY != null ? Math.round(state.elementY) : "—"}
        </span>
      </div>
    </Frame>
  );
}

function UseWindowScrollPositionDemo() {
  const { y } = useWindowScrollPosition({ throttleMs: 50 });
  return (
    <Frame label="useWindowScrollPosition — role a página">
      <p className="text-heading-05 text-foreground">y = {Math.round(y)}px</p>
    </Frame>
  );
}

function UseDropZoneDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { files, isOverDropZone } = useDropZone(ref);
  return (
    <Frame label="useDropZone — arraste arquivos pra cá">
      <div
        ref={ref}
        className="flex min-h-28 w-full items-center justify-center rounded-(--radius-md) border-2 border-dashed p-4 text-body-callout"
        style={{
          borderColor: isOverDropZone ? "var(--ks-patina)" : "var(--ks-rule)",
          color: isOverDropZone ? "var(--ks-patina)" : "var(--ks-muted)",
        }}
      >
        {files?.length ? `${files.length} arquivo(s): ${files.map((f) => f.name).join(", ")}` : "solte arquivos aqui"}
      </div>
    </Frame>
  );
}

function UseAutoScrollDemo() {
  const [lines, setLines] = useState<string[]>(["linha 1"]);
  const listRef = useAutoScroll(true, [lines]);
  useEffect(() => {
    const id = setInterval(() => {
      setLines((l) => (l.length > 40 ? l : [...l, `linha ${l.length + 1}`]));
    }, 700);
    return () => clearInterval(id);
  }, []);
  return (
    <Frame label="useAutoScroll — a lista gruda no fim; role pra cima pra soltar" noPad>
      <ul ref={listRef} className="h-48 overflow-y-auto p-(--spacing-lg) text-body-callout text-foreground">
        {lines.map((line) => (
          <li key={line} className="border-b border-rule py-1 last:border-0">
            {line}
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function UseCounterDemo() {
  const [count, { increment, decrement, reset }] = useCounter(0, { min: 0, max: 10 });
  return (
    <Frame label="useCounter — min 0, max 10">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={decrement}
          className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
        >
          −1
        </button>
        <span className="w-8 text-center text-body-title text-foreground">{count}</span>
        <button
          type="button"
          onClick={increment}
          className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
        >
          +1
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground"
        >
          reset
        </button>
      </div>
    </Frame>
  );
}

function UseStepDemo() {
  const [step, { goToNextStep, goToPrevStep, canGoToNextStep, canGoToPrevStep, reset }] = useStep(4);
  return (
    <Frame label="useStep — wizard de 4 passos">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          {Array.from({ length: 4 }, (_, i) => i + 1).map((n) => (
            <span
              key={n}
              className="size-2 rounded-(--radius-pill)"
              style={{ backgroundColor: n <= step ? "var(--ks-patina)" : "var(--ks-rule)" }}
            />
          ))}
        </div>
        <p className="text-body-callout text-foreground">passo {step} de 4</p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={!canGoToPrevStep}
            onClick={goToPrevStep}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised disabled:opacity-40"
          >
            voltar
          </button>
          <button
            type="button"
            disabled={!canGoToNextStep}
            onClick={goToNextStep}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised disabled:opacity-40"
          >
            avançar
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground"
          >
            reset
          </button>
        </div>
      </div>
    </Frame>
  );
}

function UseStopwatchDemo() {
  const { current, isPaused, play, pause, reset } = useStopwatch();
  return (
    <Frame label="useStopwatch — cronômetro dd:hh:mm:ss">
      <div className="flex flex-col items-start gap-3">
        <span className="heading-05 text-foreground">{current}</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={isPaused ? play : pause}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
          >
            {isPaused ? "iniciar" : "pausar"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground"
          >
            reset
          </button>
        </div>
      </div>
    </Frame>
  );
}

function UseThrottleDemo() {
  const [n, setN] = useState(0);
  const throttled = useThrottle(n, 1000);
  return (
    <Frame label="useThrottle — clique rápido; o valor de baixo atualiza no máximo 1x/s">
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setN((v) => v + 1)}
          className="w-fit rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
        >
          clicar (n = {n})
        </button>
        <p className="text-body-callout text-muted">
          throttled: <span className="text-patina">{throttled}</span>
        </p>
      </div>
    </Frame>
  );
}

function UseCookiesDemo() {
  const [name, setName, removeName] = useCookies<string>("cn-showcase-name", "");
  return (
    <Frame label="useCookies — persiste num cookie de verdade (recarregue a página)">
      <div className="flex flex-col gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome…"
          className="rounded-(--radius-sm) border border-rule bg-base px-3 py-2 text-body-paragraph text-foreground"
        />
        <div className="flex items-center gap-3">
          <p className="text-body-callout text-muted">
            cookie: <span className="text-foreground">{name || "—"}</span>
          </p>
          <button
            type="button"
            onClick={removeName}
            className="rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground"
          >
            limpar
          </button>
        </div>
      </div>
    </Frame>
  );
}

function UseLocalStorageDemo() {
  const [note, setNote, removeNote] = useLocalStorage("cn-showcase-note", "");
  return (
    <Frame label="useLocalStorage — sobrevive a reload; abra em outra aba e veja sincronizar">
      <div className="flex flex-col gap-2">
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Anotação…"
          className="rounded-(--radius-sm) border border-rule bg-base px-3 py-2 text-body-paragraph text-foreground"
        />
        <button
          type="button"
          onClick={removeNote}
          className="w-fit rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground"
        >
          limpar
        </button>
      </div>
    </Frame>
  );
}

function UseSessionStorageDemo() {
  const [draft, setDraft, removeDraft] = useSessionStorage("cn-showcase-draft", "");
  return (
    <Frame label="useSessionStorage — some quando a aba fecha (sobrevive a reload)">
      <div className="flex flex-col gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Rascunho…"
          className="rounded-(--radius-sm) border border-rule bg-base px-3 py-2 text-body-paragraph text-foreground"
        />
        <button
          type="button"
          onClick={removeDraft}
          className="w-fit rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground"
        >
          limpar
        </button>
      </div>
    </Frame>
  );
}

function UseHistoryDemo() {
  const [value, setValue] = useState(0);
  const { addToHistory, undo, redo, canUndo, canRedo } = useHistory(value, { capacity: 10 });
  const change = (next: number) => {
    setValue(next);
    addToHistory(next);
  };
  return (
    <Frame label="useHistory — undo/redo de um contador">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => change(value - 1)}
          className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
        >
          −1
        </button>
        <span className="w-8 text-center text-body-title text-foreground">{value}</span>
        <button
          type="button"
          onClick={() => change(value + 1)}
          className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
        >
          +1
        </button>
        <button
          type="button"
          disabled={!canUndo}
          onClick={() => setValue(undo())}
          className="rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground disabled:opacity-40"
        >
          desfazer
        </button>
        <button
          type="button"
          disabled={!canRedo}
          onClick={() => setValue(redo())}
          className="rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground disabled:opacity-40"
        >
          refazer
        </button>
      </div>
    </Frame>
  );
}

function UseLocationDemo() {
  const location = useLocation();
  return (
    <Frame label="useLocation — reage a pushState/replaceState/popstate">
      <div className="flex flex-col gap-2">
        <p className="text-body-callout text-muted">
          pathname: <span className="text-foreground">{location.pathname || "—"}</span>
        </p>
        <p className="text-body-callout text-muted">
          hash: <span className="text-foreground">{location.hash || "—"}</span>
        </p>
        <p className="text-body-callout text-muted">
          trigger: <span className="text-patina">{location.trigger}</span>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => window.history.pushState({}, "", `#demo-${Date.now() % 1000}`)}
            className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
          >
            pushState
          </button>
          <button
            type="button"
            onClick={() => window.history.replaceState({}, "", location.pathname)}
            className="rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground"
          >
            limpar hash
          </button>
        </div>
      </div>
    </Frame>
  );
}

function UseFirstVisitDemo() {
  const isFirstVisit = useFirstVisit();
  return (
    <Frame label='useFirstVisit — marcado via localStorage("firstVisit"); resete e recarregue pra ver true de novo'>
      <div className="flex items-center gap-3">
        <p className="text-body-callout" style={{ color: isFirstVisit ? "var(--ks-success)" : "var(--ks-muted)" }}>
          {isFirstVisit ? "primeira visita 🎉" : "visita recorrente"}
        </p>
        <button
          type="button"
          onClick={() => {
            window.localStorage.removeItem("firstVisit");
            window.location.reload();
          }}
          className="rounded-(--radius-sm) px-3 py-1 text-body-callout text-muted hover:text-foreground"
        >
          resetar e recarregar
        </button>
      </div>
    </Frame>
  );
}

function UseInputValueDemo() {
  const { value, onChange } = useInputValue("");
  return (
    <Frame label="useInputValue — { value, onChange } prontos pra espalhar num input">
      <div className="flex flex-col gap-2">
        <input
          value={value}
          onChange={onChange}
          placeholder="Digite aqui…"
          className="rounded-(--radius-sm) border border-rule bg-base px-3 py-2 text-body-paragraph text-foreground"
        />
        <p className="text-body-callout text-muted">{value.length} caractere(s)</p>
      </div>
    </Frame>
  );
}

function UseRerenderDemo() {
  const rerender = useRerender();
  const renderCount = useRef(0);
  renderCount.current += 1;
  return (
    <Frame label="useRerender — força um re-render sem state próprio">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={rerender}
          className="rounded-(--radius-sm) border border-rule px-3 py-1 text-body-callout text-foreground hover:bg-raised"
        >
          forçar re-render
        </button>
        <span className="text-body-callout text-muted">
          render #<span className="text-foreground">{renderCount.current}</span>
        </span>
      </div>
    </Frame>
  );
}

/* ── Batch cuicui-app-04 demos (action-menu, battery-indicator, cookie-banner, settings-panel) ── */

function ActionMenuDemo() {
  return (
    <Frame align="stretch" label="Action Menu — pílula que expande num painel de ações" noPad>
      <div className="flex min-h-[420px] w-full items-end justify-center p-8">
        <ActionMenu
          groups={[
            {
              label: "Conta",
              items: [
                { label: "Perfil", onSelect: () => {} },
                { label: "Preferências", onSelect: () => {} },
                { label: "Cobrança", onSelect: () => {} },
              ],
            },
            {
              label: "Suporte",
              items: [
                { label: "Central de ajuda", onSelect: () => {} },
                { label: "Falar com o time", onSelect: () => {} },
              ],
            },
          ]}
          triggerLabel="Ações"
        />
      </div>
    </Frame>
  );
}

function BatteryIndicatorDemo() {
  return (
    <Frame label="Battery Indicator — lê o nível de bateria do dispositivo via useBattery()">
      <BatteryIndicator />
    </Frame>
  );
}

function CookieBannerDemo() {
  return (
    <Frame align="stretch" label="Cookie Banner — consentimento persistido em cookie próprio" noPad>
      <div className="flex min-h-[220px] w-full items-end justify-end p-8">
        <CookieBanner cookieName="kikito_cn_showcase_consent">
          Usamos cookies para entender como você usa o produto e melhorar sua experiência.
        </CookieBanner>
      </div>
    </Frame>
  );
}

function SettingsPanelDemo() {
  return (
    <Frame align="stretch" label="Settings Panel — bandeja de ajustes com abas por categoria" noPad>
      <div className="flex min-h-[300px] w-full items-start justify-center p-8">
        <SettingsPanel
          categories={[
            {
              id: "profile",
              label: "Perfil",
              content: <p className="body-callout text-muted">Nome, e-mail e avatar da conta.</p>,
            },
            {
              id: "notifications",
              label: "Notificações",
              content: <p className="body-callout text-muted">Escolha quais avisos você quer receber.</p>,
            },
            {
              id: "privacy",
              label: "Privacidade",
              content: <p className="body-callout text-muted">Controle o que é compartilhado publicamente.</p>,
            },
          ]}
          triggerLabel="Ajustes"
        />
      </div>
    </Frame>
  );
}

function ModernBookCoverDemo() {
  return (
    <Frame label="Passe o mouse pra abrir a capa em 3D">
      <ModernBookCover color="patina">
        <BookCoverHeader>
          <span className="body-caption rounded-(--radius-pill) bg-black/10 px-(--spacing-sm) py-(--spacing-3xs)">
            Kikito CN
          </span>
        </BookCoverHeader>
        <BookCoverTitle>Design System em Produção</BookCoverTitle>
        <BookCoverDescription>Tokens, componentes e motion prontos pro catálogo.</BookCoverDescription>
      </ModernBookCover>
    </Frame>
  );
}

function EqualizerDemo() {
  return (
    <Frame label="Arraste os pontos pra ajustar o ganho de cada banda" noPad>
      <div className="w-full max-w-xl p-(--spacing-xl)">
        <Equalizer />
      </div>
    </Frame>
  );
}

function AirpodsMockupDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variantes">
        <Frame label="standard">
          <AirpodsMockup variant="standard" />
        </Frame>
        <Frame label="pro">
          <AirpodsMockup variant="pro" />
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function LaptopMockupDemo() {
  return (
    <Frame label="Notebook com tela em gradiente por padrão (sem src externo)" noPad>
      <div className="overflow-x-auto p-(--spacing-xl)">
        <LaptopMockup />
      </div>
    </Frame>
  );
}

function SmartphoneMockupDemo() {
  return (
    <div className="flex flex-col">
      <ShowcaseSection title="Variantes">
        <Frame label="iphone" noPad>
          <div className="overflow-x-auto p-(--spacing-xl)">
            <SmartphoneMockup variant="iphone" />
          </div>
        </Frame>
        <Frame label="pixel" noPad>
          <div className="overflow-x-auto p-(--spacing-xl)">
            <SmartphoneMockup variant="pixel" />
          </div>
        </Frame>
      </ShowcaseSection>
    </div>
  );
}

function QrCodeGeneratorDemo() {
  return (
    <Frame label="Edite o texto pra gerar um novo QR code">
      <QrCodeGenerator />
    </Frame>
  );
}

function BarCodeGeneratorDemo() {
  return (
    <Frame label="Edite o valor pra gerar um novo código de barras">
      <BarCodeGenerator />
    </Frame>
  );
}

/* ── Registry of demos keyed by group/component ── */
const DEMOS: Record<string, React.ComponentType> = {
  "hooks/use-click-outside": UseClickOutsideDemo,
  "hooks/use-event-listener": UseEventListenerDemo,
  "hooks/use-event-callback": UseEventCallbackDemo,
  "hooks/use-key-press": UseKeyPressDemo,
  "hooks/use-konami-code": UseKonamiCodeDemo,
  "hooks/use-in-view": UseInViewDemo,
  "hooks/use-measure": UseMeasureDemo,
  "hooks/use-mouse": UseMouseDemo,
  "hooks/use-window-scroll-position": UseWindowScrollPositionDemo,
  "hooks/use-drop-zone": UseDropZoneDemo,
  "hooks/use-auto-scroll": UseAutoScrollDemo,
  "hooks/use-copy-to-clipboard": UseCopyToClipboardDemo,
  "hooks/use-debounce": UseDebounceDemo,
  "hooks/use-isomorphic-layout-effect": UseIsomorphicLayoutEffectDemo,
  "hooks/use-window-size": UseWindowSizeDemo,
  "hooks/use-battery": UseBatteryDemo,
  "hooks/use-bluetooth": UseBluetoothDemo,
  "hooks/use-geolocation": UseGeolocationDemo,
  "hooks/use-network-status": UseNetworkStatusDemo,
  "hooks/use-online-status": UseOnlineStatusDemo,
  "hooks/use-memory": UseMemoryDemo,
  "hooks/use-video": UseVideoDemo,
  "hooks/use-speech-synthesis": UseSpeechSynthesisDemo,
  "hooks/use-counter": UseCounterDemo,
  "hooks/use-step": UseStepDemo,
  "hooks/use-stopwatch": UseStopwatchDemo,
  "hooks/use-throttle": UseThrottleDemo,
  "hooks/use-cookies": UseCookiesDemo,
  "hooks/use-local-storage": UseLocalStorageDemo,
  "hooks/use-session-storage": UseSessionStorageDemo,
  "hooks/use-history": UseHistoryDemo,
  "hooks/use-location": UseLocationDemo,
  "hooks/use-first-visit": UseFirstVisitDemo,
  "hooks/use-input-value": UseInputValueDemo,
  "hooks/use-rerender": UseRerenderDemo,
  "backgrounds/dark-gradient-background": DarkGradientBackgroundDemo,
  "backgrounds/warp-background": WarpBackgroundDemo,
  "backgrounds/balloon-background": BalloonBackgroundDemo,
  "backgrounds/sparkles": SparklesDemo,
  "backgrounds/canvas-reveal-effect": CanvasRevealEffectDemo,
  "backgrounds/stars-background": StarsBackgroundDemo,
  "backgrounds/shooting-stars": ShootingStarsDemo,
  "backgrounds/moving-bands": MovingBandsDemo,
  "backgrounds/background-boxes": BackgroundBoxesDemo,
  "backgrounds/background-beams": BackgroundBeamsDemo,
  "backgrounds/aurora-background": AuroraBackgroundDemo,
  "backgrounds/vortex": VortexDemo,
  "backgrounds/wavy-background": WavyBackgroundDemo,
  "backgrounds/lamp-container": LampContainerDemo,
  "backgrounds/spotlight-new": SpotlightNewDemo,
  "backgrounds/hero-highlight": HeroHighlightDemo,
  "display/mask-container": MaskContainerDemo,
  "display/google-gemini-effect": GoogleGeminiEffectDemo,
  "display/glowing-effect": GlowingEffectDemo,
  "backgrounds/background-gradient-animation": BackgroundGradientAnimationDemo,
  "backgrounds/background-lines": BackgroundLinesDemo,
  "backgrounds/background-beams-with-collision": BackgroundBeamsWithCollisionDemo,
  "backgrounds/background-ripple-effect": BackgroundRippleEffectDemo,
  "backgrounds/noise-background": NoiseBackgroundDemo,
  "backgrounds/animated-noise": AnimatedNoiseDemo,
  "backgrounds/dotted-glow-background": DottedGlowBackgroundDemo,
  "backgrounds/light-beam": LightBeamDemo,
  "display/glowing-stars-card": GlowingStarsCardDemo,
  "backgrounds/webcam-pixel-grid": WebcamPixelGridDemo,
  "charts/chart": ChartDemo,
  "display/text-effect": TextEffectDemo,
  "tokens/colors": ColorsTokens,
  "tokens/typography": TypographyTokens,
  "inputs/button": ButtonDemo,
  "inputs/button-group": ButtonGroupDemo,
  "inputs/dual-action-button": DualActionButtonDemo,
  "inputs/before-effect-button": BeforeEffectButtonDemo,
  "inputs/call-to-action-button": CallToActionButtonDemo,
  "inputs/growing-button": GrowingButtonDemo,
  "inputs/modern-animated-button": ModernAnimatedButtonDemo,
  "inputs/badge": BadgeDemo,
  "inputs/advanced-badges": AdvancedBadgesDemo,
  "inputs/clerk-badge": ClerkBadgeDemo,
  "inputs/modern-simple-badges": ModernSimpleBadgesDemo,
  "inputs/github-stars-button": GithubStarsButtonDemo,
  "inputs/input": InputDemo,
  "inputs/label": LabelDemo,
  "inputs/native-select": NativeSelectDemo,
  "inputs/select": SelectDemo,
  "inputs/textarea": TextareaDemo,
  "inputs/checkbox": CheckboxDemo,
  "inputs/radio": RadioDemo,
  "inputs/switch": SwitchDemo,
  "inputs/autocomplete": AutocompleteDemo,
  "inputs/color-picker": ColorPickerDemo,
  "inputs/arc-color-picker": ArcColorPickerDemo,
  "inputs/combobox": ComboboxDemo,
  "inputs/date-picker": DatePickerDemo,
  "inputs/date-range-picker": DateRangePickerDemo,
  "inputs/file-upload": FileUploadDemo,
  "inputs/droppable-file": DroppableFileDemo,
  "inputs/filter-bar": FilterBarDemo,
  "inputs/multi-select": MultiSelectDemo,
  "inputs/rich-select": RichSelectDemo,
  "inputs/survey-form": SurveyFormDemo,
  "inputs/time-picker": TimePickerDemo,
  "display/animated-number": AnimatedNumberDemo,
  "display/card-stack": CardStackDemo,
  "display/carousel": CarouselDemo,
  "display/event-calendar": EventCalendarDemo,
  "display/image-viewer": ImageViewerDemo,
  "display/markdown-renderer": MarkdownRendererDemo,
  "display/multi-accordion": MultiAccordionDemo,
  "display/scroll-timeline": ScrollTimelineDemo,
  "display/flip-card": FlipCardDemo,
  "display/glow-card": GlowCardDemo,
  "display/marquee-text": MarqueeTextDemo,
  "display/image-compare": ImageCompareDemo,
  "display/price-table": PriceTableDemo,
  "display/gradient-border": GradientBorderDemo,
  "display/glass-card": GlassCardDemo,
  "display/macbook-scroll": MacbookScrollDemo,
  "display/images-badge": ImagesBadgeDemo,
  "display/keyboard": KeyboardDemo,
  "display/terminal-typewriter": TerminalTypewriterDemo,
  "display/card-hover-effect": CardHoverEffectDemo,
  "display/hover-effect-card": HoverEffectCardDemo,
  "display/focus-cards": FocusCardsDemo,
  "display/animated-tooltip": AnimatedTooltipDemo,
  "display/following-pointer": FollowingPointerDemo,
  "display/follow-cursor": FollowCursorDemo,
  "display/dynamic-cards": DynamicCardsDemo,
  "display/border-trail": BorderTrailDemo,
  "display/bottom-blur-out": BottomBlurOutDemo,
  "display/trailing-images": TrailingImagesDemo,
  "display/wavy-line": WavyLineDemo,
  "display/lens": LensDemo,
  "display/sticky-scroll": StickyScrollDemo,
  "display/parallax-scroll": ParallaxScrollDemo,
  "display/hero-parallax": HeroParallaxDemo,
  "display/animated-testimonials": AnimatedTestimonialsDemo,
  "display/testimony-card": TestimonyCardDemo,
  "display/notification-card": NotificationCardDemo,
  "overlays/tooltip-card": TooltipCardDemo,
  "inputs/gooey-input": GooeyInputDemo,
  "inputs/placeholders-and-vanish-input": PlaceholdersAndVanishInputDemo,
  "display/direction-aware-hover": DirectionAwareHoverDemo,
  "display/infinite-moving-cards": InfiniteMovingCardsDemo,
  "feedback/sticky-banner": StickyBannerDemo,
  "display/container-scroll": ContainerScrollDemo,
  "display/three-d-marquee": ThreeDMarqueeDemo,
  "display/images-slider": ImagesSliderDemo,
  "display/pointer-highlight": PointerHighlightDemo,
  "display/shortcut-key": ShortcutKeyDemo,
  "display/kbd": KbdDemo,
  "display/modern-3d-kbd": Modern3dKbdDemo,
  "display/modern-detailed-kbd": ModernDetailedKbdDemo,
  "charts/sparkline": SparklineDemo,
  "charts/bar-chart": BarChartDemo,
  "charts/line-chart": LineChartDemo,
  "charts/donut-chart": DonutChartDemo,
  "charts/pie-chart": PieChartDemo,
  "charts/area-chart": AreaChartDemo,
  "data/data-grid": DataGridDemo,
  "data/data-list": DataListDemo,
  "data/table": TableDemo,
  "data/tree-table": TreeTableDemo,
  "data/tree-view": TreeViewDemo,
  "data/recursive-tree": RecursiveTreeDemo,
  "data/comparison-table": ComparisonTableDemo,
  "data/kanban": KanbanDemo,
  "data/json-viewer": JsonViewerDemo,
  "data/code-diff": CodeDiffDemo,
  "layout/bento-grid": BentoGridDemo,
  "layout/scroll-progress": ScrollProgressDemo,
  "layout/direction": DirectionDemo,
  "layout/dock": DockDemo,
  "layout/mac-dock": MacDockDemo,
  "layout/draggable": DraggableDemo,
  "layout/image-cropper": ImageCropperDemo,
  "layout/resizable": ResizableDemo,
  "feedback/confirm-button": ConfirmButtonDemo,
  "feedback/stopwatch": StopwatchDemo,
  "feedback/progress-ring": ProgressRingDemo,
  "feedback/log-viewer": LogViewerDemo,
  "feedback/magnetic-button": MagneticButtonDemo,
  "feedback/multi-step-loader": MultiStepLoaderDemo,
  "feedback/confetti-button": ConfettiButtonDemo,
  "overlays/command": CommandDemo,
  "overlays/context-menu": ContextMenuDemo,
  "overlays/mac-os-context-menu": MacOsContextMenuDemo,
  "overlays/dropdown-menu": DropdownMenuDemo,
  "overlays/mac-os-dropdown": MacOsDropdownDemo,
  "overlays/floating-menu": FloatingMenuDemo,
  "overlays/spotlight-search": SpotlightSearchDemo,
  "charts/radar-chart": RadarChartDemo,
  "charts/radial-bar-chart": RadialBarChartDemo,
  "charts/funnel-chart": FunnelChartDemo,
  "inputs/step-form": StepFormDemo,
  "inputs/currency-input": CurrencyInputDemo,
  "inputs/floating-label-input": FloatingLabelInputDemo,
  "inputs/password-input": PasswordInputDemo,
  "inputs/search-input": SearchInputDemo,
  "inputs/growing-search": GrowingSearchDemo,
  "inputs/number-input": NumberInputDemo,
  "inputs/pricing-toggle": PricingToggleDemo,
  "feedback/feedback-widget": FeedbackWidgetDemo,
  "layout/infinite-scroll": InfiniteScrollDemo,
  "display/morphing-text": MorphingTextDemo,
  "display/swipe-card": SwipeCardDemo,
  "display/pin-board": PinBoardDemo,
  "display/typewriter": TypewriterDemo,
  "display/audio-waveform": AudioWaveformDemo,
  "display/tilt-card": TiltCardDemo,
  "display/stat": StatDemo,
  "inputs/otp-input": OtpInputDemo,
  "inputs/phone-input": PhoneInputDemo,
  "feedback/countdown-timer": CountdownTimerDemo,
  "feedback/toast": ToastDemo,
  "feedback/dynamic-island-notification": DynamicIslandNotificationDemo,
  "layout/scroll-spy": ScrollSpyDemo,
  "layout/side-panel": SidePanelDemo,
  "layout/sidebar": SidebarDemo,
  "layout/scroll-reveal": ScrollRevealDemo,
  "layout/slide-in-on-scroll": SlideInOnScrollDemo,
  "display/blur-appear": BlurAppearDemo,
  "layout/mini-map": MiniMapDemo,
  "display/text-gradient": TextGradientDemo,
  "display/text-shine": TextShineDemo,
  "display/glow-text": GlowTextDemo,
  "display/variable-font-cursor": VariableFontCursorDemo,
  "display/text-wave": TextWaveDemo,
  "display/text-generate": TextGenerateDemo,
  "display/flip-words": FlipWordsDemo,
  "display/word-list-swap": WordListSwapDemo,
  "display/colourful-text": ColourfulTextDemo,
  "display/text-hover-effect": TextHoverEffectDemo,
  "display/encrypted-text": EncryptedTextDemo,
  "display/scramble-hover": ScrambleHoverDemo,
  "display/squiggly-text": SquigglyTextDemo,
  "display/layout-text-flip": LayoutTextFlipDemo,
  "display/text-reveal-card": TextRevealCardDemo,
  "display/glare-card": GlareCardDemo,
  "display/comet-card": CometCardDemo,
  "display/card-3d": Card3DDemo,
  "display/wobble-card": WobbleCardDemo,
  "display/world-map": WorldMapDemo,
  "display/3d-globe": Globe3DDemo,
  "display/evervault-card": EvervaultCardDemo,
  "display/pin-container": PinContainerDemo,
  "display/draggable-card": DraggableCardDemo,
  "display/layout-grid": LayoutGridDemo,
  "display/apple-cards-carousel": AppleCardsCarouselDemo,
  "display/video-card": VideoCardDemo,
  "display/grid-pattern": GridPatternDemo,
  "display/spotlight": SpotlightDemo,
  "inputs/number-pad": NumberPadDemo,
  "inputs/newsletter-form": NewsletterFormDemo,
  "overlays/command-bar": CommandBarDemo,
  "overlays/quick-actions": QuickActionsDemo,
  "display/quote-block": QuoteBlockDemo,
  "display/modern-simple-quote": ModernSimpleQuoteDemo,
  "display/particle-field": ParticleFieldDemo,
  "display/theme-selector": ThemeSelectorDemo,
  "display/pill-switch-theme": PillSwitchThemeDemo,
  "display/theme-switcher": ThemeSwitcherDemo,
  "display/credit-card": CreditCardDemo,
  "display/avatar-group": AvatarGroupDemo,
  "display/empty-state": EmptyStateDemo,
  "display/timeline": TimelineDemo,
  "display/stepper": StepperDemo,
  "display/code-stepper": CodeStepperDemo,
  "data/pagination": PaginationDemo,
  "layout/masonry": MasonryDemo,
  "overlays/rich-tooltip": RichTooltipDemo,
  "overlays/drawer": DrawerDemo,
  "overlays/alert-dialog": AlertDialogDemo,
  "overlays/context-card": ContextCardDemo,
  "display/activity-feed": ActivityFeedDemo,
  "display/user-card": UserCardDemo,
  "feedback/status-page": StatusPageDemo,
  "display/status-badge": StatusBadgeDemo,
  "display/tag": TagDemo,
  "inputs/tag-input": TagInputDemo,
  "inputs/inline-edit": InlineEditDemo,
  "inputs/split-button": SplitButtonDemo,
  "inputs/input-group": InputGroupDemo,
  "display/ping": PingDemo,
  "inputs/rating": RatingDemo,
  "layout/scroll-area": ScrollAreaDemo,
  "data/virtual-list": VirtualListDemo,
  "feedback/banner": BannerDemo,
  "feedback/floating-growing-banner": FloatingGrowingBannerDemo,
  "feedback/alert": AlertDemo,
  "feedback/modern-glassy-alert": ModernGlassyAlertDemo,
  "feedback/simple-alert": SimpleAlertDemo,
  "display/callout": CalloutDemo,
  "display/card": CardDemo,
  "display/dynamic-square-background": DynamicSquareBackgroundDemo,
  "display/modern-inner-shadow": ModernInnerShadowCardDemo,
  "display/code-block": CodeBlockDemo,
  "display/advanced-code-block": AdvancedCodeBlockDemo,
  "display/code-card": CodeCardDemo,
  "display/code-snippet": CodeSnippetDemo,
  "display/inline-code": InlineCodeDemo,
  "display/avatar": AvatarDemo,
  "overlays/tooltip": TooltipDemo,
  "overlays/popover": PopoverDemo,
  "data/headless-table": HeadlessTableDemo,
  "display/hover-card": HoverCardDemo,
  "display/icon-box": IconBoxDemo,
  "display/item": ItemDemo,
  "display/tabs": TabsDemo,
  "display/accordion": AccordionDemo,
  "display/collapsible": CollapsibleDemo,
  "feedback/progress": ProgressDemo,
  "feedback/spinner": SpinnerDemo,
  "feedback/spinner-loader": SpinnerLoaderDemo,
  "feedback/three-dot-simple-loader": ThreeDotSimpleLoaderDemo,
  "feedback/skeleton": SkeletonDemo,
  "feedback/classic-pulse": ClassicPulseSkeletonDemo,
  "feedback/shiny-gradient": SkeletonShinyGradientDemo,
  "overlays/modal": ModalDemo,
  "overlays/link-preview": LinkPreviewDemo,
  "overlays/expandable-card": ExpandableCardListDemo,
  "layout/separator": SeparatorDemo,
  "inputs/slider": SliderDemo,
  "inputs/elastic-slider": ElasticSliderDemo,
  "inputs/simple-modern-slider": SimpleModernSliderDemo,
  "inputs/range-slider": RangeSliderDemo,
  "inputs/toggle": ToggleDemo,
  "inputs/toggle-group": ToggleGroupDemo,
  "inputs/segmented-control": SegmentedControlDemo,
  "display/checklist": ChecklistDemo,
  "display/breadcrumb": BreadcrumbDemo,
  "display/copy-button": CopyButtonDemo,
  "charts/gauge": GaugeDemo,
  "charts/skill-bar": SkillBarDemo,
  "layout/table-of-contents": TableOfContentsDemo,
  "layout/modul-inspired-toc": ModulInspiredTocDemo,
  "display/word-counter": WordCounterDemo,
  "display/animated-list": AnimatedListDemo,
  // achado 2026-08-27: as 31 abaixo tinham a funcao Demo escrita mas nunca foram wireadas
  // aqui — pagina real ficava em branco/quebrada pra usuario (mesmo bug de floating-menu/hover-card)
  "display/accordion-group": AccordionGroupDemo,
  "layout/aspect-ratio": AspectRatioDemo,
  "inputs/calendar": CalendarDemo,
  "display/chat-bubble": ChatBubbleDemo,
  "chat/marker": MarkerDemo,
  "chat/bubble": BubbleDemo,
  "chat/message": MessageDemo,
  "chat/attachment": AttachmentDemo,
  "chat/message-scroller": MessageScrollerDemo,
  "inputs/chip-group": ChipGroupDemo,
  "display/dot-stepper": DotStepperDemo,
  "inputs/fab": FabDemo,
  "display/feature-list": FeatureListDemo,
  "layout/floating-bar": FloatingBarDemo,
  "inputs/moving-border": MovingBorderDemo,
  "inputs/shiny-rotating-border-button": ShinyRotatingBorderButtonDemo,
  "inputs/hover-border-gradient": HoverBorderGradientDemo,
  "layout/floating-navbar": FloatingNavbarDemo,
  "layout/navbar-menu": NavbarMenuDemo,
  "layout/simple-with-cta": SimpleWithCtaDemo,
  "layout/resizable-navbar": ResizableNavbarDemo,
  "inputs/form": FormDemo,
  "inputs/form-field": FormFieldDemo,
  "display/keyboard-shortcuts": KeyboardShortcutsDemo,
  "display/media-player": MediaPlayerDemo,
  "display/metric-card": MetricCardDemo,
  "layout/navigation-menu": NavigationMenuDemo,
  "layout/vercel-navigation": VercelNavigationDemo,
  "layout/menubar": MenubarDemo,
  "display/note-card": NoteCardDemo,
  "feedback/notice-bar": NoticeBarDemo,
  "feedback/notification-bell": NotificationBellDemo,
  "feedback/onboarding-tour": OnboardingTourDemo,
  "display/password-strength": PasswordStrengthDemo,
  "display/pricing-card": PricingCardDemo,
  "display/squish-pricing-card": SquishPricingCardDemo,
  "display/progress-steps": ProgressStepsDemo,
  "inputs/rating-input": RatingInputDemo,
  "display/read-more": ReadMoreDemo,
  "display/receipt-card": ReceiptCardDemo,
  "display/ribbon": RibbonDemo,
  "inputs/signature-pad": SignaturePadDemo,
  "layout/sortable-list": SortableListDemo,
  "display/stats-card": StatsCardDemo,
  "display/tag-cloud": TagCloudDemo,
  "display/terminal-block": TerminalBlockDemo,
  "inputs/text-editor": TextEditorDemo,
  "display/timeline-progress": TimelineProgressDemo,
  "layout/vertical-nav": VerticalNavDemo,
  "layout/side-menu-smooth-hover": SideMenuSmoothHoverDemo,
  "display/window-frame": WindowFrameDemo,
  "overlays/action-menu": ActionMenuDemo,
  "display/battery-indicator": BatteryIndicatorDemo,
  "feedback/cookie-banner": CookieBannerDemo,
  "display/settings-panel": SettingsPanelDemo,
  "display/modern-book-cover": ModernBookCoverDemo,
  "display/equalizer": EqualizerDemo,
  "display/airpods-mockup": AirpodsMockupDemo,
  "display/laptop-mockup": LaptopMockupDemo,
  "display/smartphone-mockup": SmartphoneMockupDemo,
  "display/qr-code-generator": QrCodeGeneratorDemo,
  "display/bar-code-generator": BarCodeGeneratorDemo,
};

/* ── Showcase wrapper ── */
export function CnShowcase({ group, component }: ShowcaseProps) {
  const key = `${group}/${component}`;
  const DemoComponent = DEMOS[key];

  if (DemoComponent) {
    return (
      <div className="w-full">
        <DemoComponent />
      </div>
    );
  }

  return (
    <div className="rounded-(--radius-lg) border-2 border-dashed border-rule p-12 flex flex-col items-center justify-center gap-3 min-h-[280px]">
      <span className="text-heading-03">🚧</span>
      <p className="text-body-callout font-medium text-foreground">Demo coming soon</p>
      <p className="text-body-caption text-faint">
        Add a demo component to DEMOS in _showcase.tsx for{" "}
        <code className="bg-raised px-1 rounded text-patina">{key}</code>
      </p>
    </div>
  );
}
