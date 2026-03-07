import { useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import AltRouteRoundedIcon from '@mui/icons-material/AltRouteRounded'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded'
import HubRoundedIcon from '@mui/icons-material/HubRounded'
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import PlayCircleRoundedIcon from '@mui/icons-material/PlayCircleRounded'
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded'
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded'
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded'
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded'
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded'
import TuneRoundedIcon from '@mui/icons-material/TuneRounded'
import { Footer, NetraLogo } from '@netratechai/theme'
import apCursorActivity from '@/content/assets/ap-cursor.png'
import workshopDeckData from '@/content/ai-workshop-slides.json'
import dbCursorActivity from '@/content/assets/db-cursor.png'

const SERIF = "'Instrument Serif', Georgia, serif"
const MONO = "'JetBrains Mono', monospace"

const ICONS = {
  sparkles: AutoAwesomeRoundedIcon,
  workflow: HubRoundedIcon,
  chart: InsightsRoundedIcon,
  shield: ShieldRoundedIcon,
  terminal: TerminalRoundedIcon,
  model: PsychologyRoundedIcon,
  users: GroupsRoundedIcon,
  play: PlayCircleRoundedIcon,
  check: CheckCircleRoundedIcon,
  route: AltRouteRoundedIcon,
  tune: TuneRoundedIcon,
  rocket: RocketLaunchRoundedIcon,
} as const

const ACCENTS = {
  violet: {
    solid: '#8b5cf6',
    soft: 'rgba(139, 92, 246, 0.16)',
    border: 'rgba(139, 92, 246, 0.32)',
    glow: 'rgba(139, 92, 246, 0.42)',
  },
  cyan: {
    solid: '#22d3ee',
    soft: 'rgba(34, 211, 238, 0.16)',
    border: 'rgba(34, 211, 238, 0.30)',
    glow: 'rgba(34, 211, 238, 0.38)',
  },
  amber: {
    solid: '#f59e0b',
    soft: 'rgba(245, 158, 11, 0.16)',
    border: 'rgba(245, 158, 11, 0.28)',
    glow: 'rgba(245, 158, 11, 0.34)',
  },
  emerald: {
    solid: '#34d399',
    soft: 'rgba(52, 211, 153, 0.16)',
    border: 'rgba(52, 211, 153, 0.28)',
    glow: 'rgba(52, 211, 153, 0.34)',
  },
  rose: {
    solid: '#fb7185',
    soft: 'rgba(251, 113, 133, 0.16)',
    border: 'rgba(251, 113, 133, 0.30)',
    glow: 'rgba(251, 113, 133, 0.36)',
  },
} as const

type IconName = keyof typeof ICONS
type AccentName = keyof typeof ACCENTS
type LayoutName = 'hero' | 'process' | 'diagram' | 'terminal' | 'checklist' | 'cta' | 'profiles'
type PersonId = 'aleksandar' | 'daniel'

type PanelItem = {
  label: string
  value?: string
  caption?: string
  icon?: IconName
}

type PersonProfile = {
  id: PersonId
  name: string
  title?: string
  githubUrl: string
  linkedinUrl: string
  activityLabel?: string
}

type StatItem = {
  label: string
  value: string
}

type WorkshopSlide = {
  id: string
  layout: LayoutName
  accent: AccentName
  eyebrow: string
  title: string
  description: string
  highlights: string[]
  bullets: string[]
  stats: StatItem[]
  panelTitle: string
  panelBody: string
  panelItems: PanelItem[]
  codeLines?: string[]
  people?: PersonProfile[]
  quote?: string
}

type WorkshopDeck = {
  deckTitle: string
  deckSubtitle: string
  slides: WorkshopSlide[]
}

const workshopDeck = workshopDeckData as WorkshopDeck

const PROFILE_MEDIA: Record<
  PersonId,
  { avatarSrc: string; avatarAlt: string; activitySrc: string; activityAlt: string }
> = {
  aleksandar: {
    avatarSrc: '/alek.jpeg',
    avatarAlt: 'Profile photo of Aleksandar Petrovic',
    activitySrc: apCursorActivity,
    activityAlt: 'Cursor activity for Aleksandar Petrovic',
  },
  daniel: {
    avatarSrc: '/daniel.jpeg',
    avatarAlt: 'Profile photo of Daniel Brandao',
    activitySrc: dbCursorActivity,
    activityAlt: 'Cursor activity for Daniel Brandao',
  },
}

function getAccent(accent: AccentName) {
  return ACCENTS[accent] ?? ACCENTS.violet
}

function getIcon(iconName?: string) {
  return ICONS[(iconName as IconName) ?? 'sparkles'] ?? AutoAwesomeRoundedIcon
}

function formatSlideNumber(index: number) {
  return String(index + 1).padStart(2, '0')
}

function buildMotionStyle(isActive: boolean, delay = 0) {
  return {
    opacity: isActive ? 1 : 0,
    transform: isActive ? 'translateY(0)' : 'translateY(20px)',
    transition: 'opacity 560ms cubic-bezier(0.16, 1, 0.3, 1), transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
    transitionDelay: `${delay}ms`,
  } as const
}

function HeroVisual({
  slide,
  accent,
  isActive,
}: {
  slide: WorkshopSlide
  accent: ReturnType<typeof getAccent>
  isActive: boolean
}) {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: 420,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        '@keyframes workshopPulse': {
          '0%, 100%': { transform: 'scale(0.96)', opacity: 0.55 },
          '50%': { transform: 'scale(1.04)', opacity: 1 },
        },
        '@keyframes workshopFloat': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: '18%',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent.soft} 0%, rgba(255,255,255,0.03) 60%, transparent 100%)`,
          filter: 'blur(20px)',
          animation: isActive ? 'workshopPulse 4.8s ease-in-out infinite' : 'none',
        }}
      />

      <Box
        sx={{
          position: 'relative',
          width: { xs: 210, sm: 280 },
          height: { xs: 210, sm: 280 },
          borderRadius: '50%',
          border: `1px solid ${accent.border}`,
          background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(9,12,20,0.88) 72%)',
          boxShadow: `0 0 60px -16px ${accent.glow}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          p: 3,
          animation: isActive ? 'workshopFloat 6s ease-in-out infinite' : 'none',
        }}
      >
        <Box>
          <Typography
            sx={{
              fontFamily: MONO,
              fontSize: '0.75rem',
              letterSpacing: 2,
              textTransform: 'uppercase',
              opacity: 0.55,
              mb: 1,
            }}
          >
            {slide.panelTitle}
          </Typography>
          <Typography
            sx={{
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontSize: { xs: '1.5rem', sm: '2rem' },
              lineHeight: 1,
            }}
          >
            {slide.panelBody}
          </Typography>
        </Box>
      </Box>

      {slide.panelItems.map((item, index) => {
        const angle = (Math.PI * 2 * index) / slide.panelItems.length - Math.PI / 2
        const x = Math.cos(angle) * 150
        const y = Math.sin(angle) * 140
        const Icon = getIcon(item.icon)

        return (
          <Box
            key={item.label}
            sx={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
              width: { xs: 140, sm: 164 },
              p: 1.5,
              borderRadius: 2,
              border: `1px solid ${accent.border}`,
              background: 'rgba(4, 7, 14, 0.82)',
              backdropFilter: 'blur(12px)',
              boxShadow: `0 20px 50px -28px ${accent.glow}`,
              ...buildMotionStyle(isActive, 120 + index * 80),
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: 1.5,
                  display: 'grid',
                  placeItems: 'center',
                  color: accent.solid,
                  bgcolor: accent.soft,
                }}
              >
                <Icon sx={{ fontSize: '1rem' }} />
              </Box>
              <Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>
                {item.label}
              </Typography>
            </Stack>
            <Typography sx={{ fontSize: '0.72rem', opacity: 0.65 }}>
              {item.caption}
            </Typography>
          </Box>
        )
      })}
    </Box>
  )
}

function ProcessVisual({
  slide,
  accent,
  isActive,
}: {
  slide: WorkshopSlide
  accent: ReturnType<typeof getAccent>
  isActive: boolean
}) {
  return (
    <Stack spacing={1.5}>
      <Box sx={buildMotionStyle(isActive, 80)}>
        <Typography
          sx={{
            fontFamily: MONO,
            fontSize: '0.75rem',
            letterSpacing: 2,
            textTransform: 'uppercase',
            opacity: 0.5,
          }}
        >
          {slide.panelTitle}
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.78 }}>
          {slide.panelBody}
        </Typography>
      </Box>

      {slide.panelItems.map((item, index) => (
        <Box
          key={item.label}
          sx={{
            borderRadius: 2.5,
            border: `1px solid ${accent.border}`,
            background: 'rgba(4, 7, 14, 0.78)',
            p: 2,
            ...buildMotionStyle(isActive, 160 + index * 90),
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.25 }}>
            <Box
              sx={{
                minWidth: 42,
                height: 42,
                borderRadius: 2,
                display: 'grid',
                placeItems: 'center',
                color: accent.solid,
                bgcolor: accent.soft,
                fontFamily: MONO,
                fontSize: '0.8rem',
                letterSpacing: 1,
              }}
            >
              {item.value}
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontWeight: 600, mb: 0.25 }}>{item.label}</Typography>
              <Typography sx={{ fontSize: '0.85rem', opacity: 0.65 }}>
                {item.caption}
              </Typography>
            </Box>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={isActive ? (index + 1) * 24 : 0}
            sx={{
              height: 7,
              borderRadius: 999,
              bgcolor: 'rgba(255,255,255,0.06)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 999,
                background: `linear-gradient(90deg, ${accent.solid} 0%, rgba(255,255,255,0.9) 100%)`,
                transition: 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1)',
              },
            }}
          />
        </Box>
      ))}
    </Stack>
  )
}

function DiagramVisual({
  slide,
  accent,
  isActive,
}: {
  slide: WorkshopSlide
  accent: ReturnType<typeof getAccent>
  isActive: boolean
}) {
  const positions = useMemo(
    () => [
      { left: '50%', top: '6%' },
      { left: '12%', top: '38%' },
      { left: '50%', top: '74%' },
      { left: '82%', top: '38%' },
    ],
    [],
  )

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: 420,
        '@keyframes workshopRotate': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 1000 700"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: isActive ? 1 : 0,
          transition: 'opacity 500ms ease',
        }}
      >
        <defs>
          <linearGradient id="workshop-flow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accent.solid} stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path d="M 500 110 C 500 210 500 220 500 300" fill="none" stroke="url(#workshop-flow)" strokeWidth="2" />
        <path d="M 220 305 C 300 305 350 305 425 305" fill="none" stroke="url(#workshop-flow)" strokeWidth="2" />
        <path d="M 575 305 C 645 305 710 305 790 305" fill="none" stroke="url(#workshop-flow)" strokeWidth="2" />
        <path d="M 500 390 C 500 500 500 515 500 585" fill="none" stroke="url(#workshop-flow)" strokeWidth="2" />
        <circle r="5" fill={accent.solid}>
          <animateMotion dur="3s" repeatCount="indefinite" path="M 500 110 C 500 210 500 220 500 300" />
        </circle>
        <circle r="5" fill="#ffffff">
          <animateMotion dur="3s" repeatCount="indefinite" begin="0.8s" path="M 220 305 C 300 305 350 305 425 305" />
        </circle>
        <circle r="5" fill={accent.solid}>
          <animateMotion dur="3s" repeatCount="indefinite" begin="1.6s" path="M 575 305 C 645 305 710 305 790 305" />
        </circle>
      </Box>

      <Box
        sx={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 180,
          height: 180,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          border: `1px solid ${accent.border}`,
          bgcolor: 'rgba(4, 7, 14, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          p: 3,
          boxShadow: `0 0 70px -22px ${accent.glow}`,
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: -16,
            borderRadius: '50%',
            border: `1px dashed ${accent.border}`,
            animation: isActive ? 'workshopRotate 16s linear infinite' : 'none',
          }}
        />
        <Box>
          <Typography
            sx={{
              fontFamily: MONO,
              fontSize: '0.72rem',
              letterSpacing: 2,
              textTransform: 'uppercase',
              opacity: 0.5,
              mb: 1,
            }}
          >
            {slide.panelTitle}
          </Typography>
          <Typography
            sx={{
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontSize: '1.6rem',
              lineHeight: 1,
            }}
          >
            Human-aware agent loop
          </Typography>
        </Box>
      </Box>

      {slide.panelItems.slice(0, 4).map((item, index) => {
        const Icon = getIcon(item.icon)
        const position = positions[index]

        return (
          <Box
            key={item.label}
            sx={{
              position: 'absolute',
              left: position.left,
              top: position.top,
              width: 180,
              transform: 'translate(-50%, -50%)',
              borderRadius: 2.5,
              border: `1px solid ${accent.border}`,
              bgcolor: 'rgba(4, 7, 14, 0.82)',
              p: 1.75,
              ...buildMotionStyle(isActive, 150 + index * 90),
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: 1.5,
                  display: 'grid',
                  placeItems: 'center',
                  color: accent.solid,
                  bgcolor: accent.soft,
                }}
              >
                <Icon sx={{ fontSize: '1rem' }} />
              </Box>
              <Typography sx={{ fontWeight: 600, fontSize: '0.85rem' }}>
                {item.label}
              </Typography>
            </Stack>
            <Typography sx={{ fontSize: '0.75rem', opacity: 0.64 }}>
              {item.caption}
            </Typography>
          </Box>
        )
      })}

      {slide.panelItems[4] && (
        <Box
          sx={{
            position: 'absolute',
            right: 18,
            bottom: 18,
            width: 180,
            borderRadius: 2.5,
            border: `1px solid ${accent.border}`,
            bgcolor: 'rgba(4, 7, 14, 0.82)',
            p: 1.75,
            ...buildMotionStyle(isActive, 540),
          }}
        >
          <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', letterSpacing: 1.5, textTransform: 'uppercase', opacity: 0.5 }}>
            Operator layer
          </Typography>
          <Typography sx={{ mt: 0.8, fontWeight: 600 }}>
            {slide.panelItems[4].label}
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', opacity: 0.64, mt: 0.5 }}>
            {slide.panelItems[4].caption}
          </Typography>
        </Box>
      )}
    </Box>
  )
}

function TerminalVisual({
  slide,
  accent,
  isActive,
}: {
  slide: WorkshopSlide
  accent: ReturnType<typeof getAccent>
  isActive: boolean
}) {
  return (
    <Stack spacing={1.5}>
      <Box
        sx={{
          borderRadius: 3,
          border: `1px solid ${accent.border}`,
          bgcolor: 'rgba(3, 5, 10, 0.92)',
          overflow: 'hidden',
          ...buildMotionStyle(isActive, 100),
        }}
      >
        <Stack direction="row" spacing={1} sx={{ px: 2, py: 1.25, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#fb7185' }} />
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#f59e0b' }} />
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#34d399' }} />
        </Stack>

        <Box sx={{ px: 2, py: 2.5 }}>
          {(slide.codeLines ?? []).map((line, index) => (
            <Typography
              key={`${slide.id}-${index}`}
              component="pre"
              sx={{
                m: 0,
                mb: 1.2,
                fontFamily: MONO,
                fontSize: { xs: '0.72rem', md: '0.82rem' },
                color: index % 2 === 0 ? '#d1fae5' : 'rgba(255,255,255,0.7)',
                whiteSpace: 'pre-wrap',
                ...buildMotionStyle(isActive, 170 + index * 80),
              }}
            >
              {line}
            </Typography>
          ))}
        </Box>
      </Box>

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
        {slide.panelItems.map((item, index) => {
          const Icon = getIcon(item.icon)

          return (
            <Box
              key={item.label}
              sx={{
                flex: 1,
                borderRadius: 2.5,
                border: `1px solid ${accent.border}`,
                bgcolor: 'rgba(4, 7, 14, 0.78)',
                p: 1.75,
                ...buildMotionStyle(isActive, 520 + index * 90),
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.8 }}>
                <Icon sx={{ fontSize: '1rem', color: accent.solid }} />
                <Typography sx={{ fontWeight: 600, fontSize: '0.85rem' }}>
                  {item.label}
                </Typography>
              </Stack>
              <Typography sx={{ fontSize: '0.76rem', opacity: 0.66 }}>
                {item.caption}
              </Typography>
            </Box>
          )
        })}
      </Stack>
    </Stack>
  )
}

function ChecklistVisual({
  slide,
  accent,
  isActive,
}: {
  slide: WorkshopSlide
  accent: ReturnType<typeof getAccent>
  isActive: boolean
}) {
  return (
    <Stack spacing={1.5}>
      <Box sx={buildMotionStyle(isActive, 90)}>
        <Typography
          sx={{
            fontFamily: MONO,
            fontSize: '0.75rem',
            letterSpacing: 2,
            textTransform: 'uppercase',
            opacity: 0.5,
          }}
        >
          {slide.panelTitle}
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.78 }}>
          {slide.panelBody}
        </Typography>
      </Box>

      {slide.panelItems.map((item, index) => {
        const Icon = getIcon(item.icon)
        const progressValue = Number(item.value ?? '0')

        return (
          <Box
            key={item.label}
            sx={{
              borderRadius: 2.5,
              border: `1px solid ${accent.border}`,
              bgcolor: 'rgba(4, 7, 14, 0.8)',
              p: 2,
              ...buildMotionStyle(isActive, 180 + index * 90),
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.2 }}>
              <Icon sx={{ fontSize: '1rem', color: accent.solid }} />
              <Typography sx={{ fontWeight: 600, flex: 1 }}>{item.label}</Typography>
              <Typography sx={{ fontFamily: MONO, color: accent.solid }}>
                {item.value}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={isActive ? progressValue : 0}
              sx={{
                height: 8,
                borderRadius: 999,
                bgcolor: 'rgba(255,255,255,0.06)',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${accent.solid} 0%, rgba(255,255,255,0.95) 100%)`,
                },
              }}
            />
            <Typography sx={{ mt: 1, fontSize: '0.78rem', opacity: 0.66 }}>
              {item.caption}
            </Typography>
          </Box>
        )
      })}

      {slide.quote && (
        <Box
          sx={{
            borderRadius: 2.5,
            border: `1px solid ${accent.border}`,
            background: `linear-gradient(135deg, ${accent.soft} 0%, rgba(4, 7, 14, 0.82) 100%)`,
            p: 2,
            ...buildMotionStyle(isActive, 520),
          }}
        >
          <Typography
            sx={{
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontSize: { xs: '1.2rem', md: '1.45rem' },
              lineHeight: 1.2,
            }}
          >
            {slide.quote}
          </Typography>
        </Box>
      )}
    </Stack>
  )
}

function ProfilesVisual({
  slide,
  accent,
  isActive,
}: {
  slide: WorkshopSlide
  accent: ReturnType<typeof getAccent>
  isActive: boolean
}) {
  const people = slide.people ?? []

  return (
    <Stack spacing={2.5} sx={{ height: '100%' }}>
      <Box sx={buildMotionStyle(isActive, 40)}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
        >
          <Chip
            label={slide.eyebrow}
            sx={{
              color: accent.solid,
              bgcolor: accent.soft,
              border: `1px solid ${accent.border}`,
              fontFamily: MONO,
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          />
          <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', opacity: 0.5 }}>
            {people.length} workshop hosts
          </Typography>
        </Stack>
        <Typography
          sx={{
            mt: 1.5,
            fontFamily: SERIF,
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: { xs: '2.2rem', md: '3rem' },
            lineHeight: 0.98,
          }}
        >
          {slide.title}
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, minmax(0, 1fr))' },
          gap: 3,
          flex: 1,
          minHeight: 0,
        }}
      >
        {people.map((person, index) => {
          const media = PROFILE_MEDIA[person.id]
          const cardAccent = index === 0 ? ACCENTS.violet : ACCENTS.emerald

          return (
            <Box
              key={person.id}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 3,
                border: `1px solid ${cardAccent.border}`,
                bgcolor: 'rgba(4, 7, 14, 0.9)',
                overflow: 'hidden',
                boxShadow: `0 24px 60px -36px ${cardAccent.glow}`,
                ...buildMotionStyle(isActive, 120 + index * 80),
              }}
            >
              <Stack spacing={2.5} sx={{ p: { xs: 2.5, md: 3 }, flex: 1 }}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={1.75}
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                >
                  <Box
                    component="img"
                    src={media.avatarSrc}
                    alt={media.avatarAlt}
                    sx={{
                      width: { xs: 120, md: 148 },
                      height: { xs: 120, md: 148 },
                      borderRadius: 3,
                      objectFit: 'cover',
                      flexShrink: 0,
                      border: `1px solid ${cardAccent.border}`,
                      boxShadow: `0 16px 36px -24px ${cardAccent.glow}`,
                    }}
                  />

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Chip
                      size="small"
                      label={`Host ${formatSlideNumber(index)}`}
                      sx={{
                        mb: 1,
                        color: cardAccent.solid,
                        bgcolor: cardAccent.soft,
                        border: `1px solid ${cardAccent.border}`,
                        fontFamily: MONO,
                        letterSpacing: 1,
                        textTransform: 'uppercase',
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: SERIF,
                        fontStyle: 'italic',
                        fontSize: { xs: '1.5rem', md: '1.75rem' },
                        lineHeight: 1,
                      }}
                    >
                      {person.name}
                    </Typography>
                    {person.title && (
                      <Typography sx={{ mt: 0.5, opacity: 0.68 }}>
                        {person.title}
                      </Typography>
                    )}
                    <Stack
                      direction="row"
                      spacing={1}
                      flexWrap="wrap"
                      useFlexGap
                      sx={{ mt: 1.5 }}
                    >
                      <Button
                        component="a"
                        href={person.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        variant="glass"
                        size="small"
                        startIcon={<GitHubIcon />}
                      >
                        GitHub
                      </Button>
                      <Button
                        component="a"
                        href={person.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        variant="glass"
                        size="small"
                        startIcon={<LinkedInIcon />}
                      >
                        LinkedIn
                      </Button>
                    </Stack>
                  </Box>
                </Stack>

                <Box
                  sx={{
                    borderRadius: 2.5,
                    border: `1px solid ${cardAccent.border}`,
                    bgcolor: 'rgba(255,255,255,0.02)',
                    p: 1.75,
                    flex: 1,
                    minHeight: 0,
                  }}
                >
                  <Typography
                    sx={{
                      mb: 1,
                      fontFamily: MONO,
                      fontSize: '0.72rem',
                      letterSpacing: 1.5,
                      textTransform: 'uppercase',
                      opacity: 0.5,
                    }}
                  >
                    Recent Cursor activity
                  </Typography>
                  <Box
                    component="img"
                    src={media.activitySrc}
                    alt={media.activityAlt}
                    sx={{
                      display: 'block',
                      width: '100%',
                      height: { xs: 220, md: 280 },
                      objectFit: 'contain',
                      borderRadius: 2,
                      bgcolor: 'rgba(4, 7, 14, 0.88)',
                    }}
                  />
                </Box>
              </Stack>
            </Box>
          )
        })}
      </Box>
    </Stack>
  )
}

function CtaVisual({
  slide,
  accent,
  isActive,
  onRestart,
}: {
  slide: WorkshopSlide
  accent: ReturnType<typeof getAccent>
  isActive: boolean
  onRestart: () => void
}) {
  return (
    <Stack spacing={1.5} sx={{ height: '100%', justifyContent: 'space-between' }}>
      <Box
        sx={{
          borderRadius: 3,
          border: `1px solid ${accent.border}`,
          background: `linear-gradient(135deg, ${accent.soft} 0%, rgba(4, 7, 14, 0.86) 100%)`,
          p: 2.5,
          ...buildMotionStyle(isActive, 100),
        }}
      >
        <Typography
          sx={{
            fontFamily: MONO,
            fontSize: '0.75rem',
            letterSpacing: 2,
            textTransform: 'uppercase',
            opacity: 0.5,
          }}
        >
          {slide.panelTitle}
        </Typography>
        <Typography
          sx={{
            mt: 1,
            fontFamily: SERIF,
            fontStyle: 'italic',
            fontSize: { xs: '1.5rem', md: '1.9rem' },
            lineHeight: 1.05,
          }}
        >
          {slide.panelBody}
        </Typography>
      </Box>

      <Stack spacing={1.25}>
        {slide.panelItems.map((item, index) => {
          const Icon = getIcon(item.icon)

          return (
            <Box
              key={item.label}
              sx={{
                borderRadius: 2.5,
                border: `1px solid ${accent.border}`,
                bgcolor: 'rgba(4, 7, 14, 0.8)',
                p: 1.75,
                ...buildMotionStyle(isActive, 180 + index * 90),
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <Icon sx={{ fontSize: '1rem', color: accent.solid }} />
                <Box>
                  <Typography sx={{ fontWeight: 600, fontSize: '0.85rem' }}>
                    {item.label}
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', opacity: 0.66 }}>
                    {item.caption}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          )
        })}
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={buildMotionStyle(isActive, 520)}>
        <Button variant="glass" startIcon={<ReplayRoundedIcon />} onClick={onRestart}>
          Restart deck
        </Button>
        <Button
          variant="outlined"
          onClick={onRestart}
          sx={{
            borderColor: accent.border,
            color: '#fff',
            '&:hover': {
              borderColor: accent.solid,
              bgcolor: accent.soft,
            },
          }}
        >
          Back to intro
        </Button>
      </Stack>
    </Stack>
  )
}

function renderVisual(
  slide: WorkshopSlide,
  accent: ReturnType<typeof getAccent>,
  isActive: boolean,
  onRestart: () => void,
) {
  switch (slide.layout) {
    case 'hero':
      return <HeroVisual slide={slide} accent={accent} isActive={isActive} />
    case 'process':
      return <ProcessVisual slide={slide} accent={accent} isActive={isActive} />
    case 'diagram':
      return <DiagramVisual slide={slide} accent={accent} isActive={isActive} />
    case 'terminal':
      return <TerminalVisual slide={slide} accent={accent} isActive={isActive} />
    case 'checklist':
      return <ChecklistVisual slide={slide} accent={accent} isActive={isActive} />
    case 'profiles':
      return <ProfilesVisual slide={slide} accent={accent} isActive={isActive} />
    case 'cta':
      return (
        <CtaVisual
          slide={slide}
          accent={accent}
          isActive={isActive}
          onRestart={onRestart}
        />
      )
    default:
      return null
  }
}

export function AiWorkshopDeck() {
  const [activeSlide, setActiveSlide] = useState(0)
  const slideCount = workshopDeck.slides.length

  const handlePrevious = () => {
    setActiveSlide((currentSlide) => Math.max(currentSlide - 1, 0))
  }

  const handleNext = () => {
    setActiveSlide((currentSlide) => Math.min(currentSlide + 1, slideCount - 1))
  }

  const handleRestart = () => {
    setActiveSlide(0)
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        setActiveSlide((currentSlide) => Math.min(currentSlide + 1, slideCount - 1))
      }

      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        setActiveSlide((currentSlide) => Math.max(currentSlide - 1, 0))
      }

      if (event.key === 'Home') {
        setActiveSlide(0)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [slideCount])

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          flex: 1,
          px: { xs: 2.5, md: 4 },
          pt: { xs: 2.5, md: 4 },
          pb: { xs: 3, md: 4 },
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <NetraLogo subBrand="tech.ai" />
            <Box>
              <Typography
                sx={{
                  fontFamily: MONO,
                  fontSize: '0.72rem',
                  letterSpacing: 2.5,
                  textTransform: 'uppercase',
                  opacity: 0.5,
                }}
              >
                {workshopDeck.deckTitle}
              </Typography>
              <Typography sx={{ opacity: 0.7 }}>
                {workshopDeck.deckSubtitle}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
            <Chip
              label={
                slideCount > 1
                  ? `Slide ${formatSlideNumber(activeSlide)} / ${formatSlideNumber(slideCount - 1)}`
                  : 'Workshop spotlight'
              }
              sx={{
                bgcolor: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            />
            {slideCount > 1 ? (
              <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', opacity: 0.5 }}>
                Use arrows or click the progress markers
              </Typography>
            ) : (
              <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', opacity: 0.5 }}>
                One slide focused on the workshop builders
              </Typography>
            )}
          </Stack>
        </Stack>

        <Box
          sx={{
            position: 'relative',
            flex: 1,
            minHeight: { xs: 900, lg: 760 },
          }}
        >
          {workshopDeck.slides.map((slide, index) => {
            const accent = getAccent(slide.accent)
            const distanceFromActive = index - activeSlide
            const isActive = distanceFromActive === 0

            return (
              <Box
                key={slide.id}
                sx={{
                  position: 'absolute',
                  inset: 0,
                  p: { xs: 2, md: 3 },
                  borderRadius: 5,
                  border: `1px solid ${accent.border}`,
                  background: `
                    radial-gradient(circle at top right, ${accent.soft} 0%, rgba(255,255,255,0.02) 28%, rgba(4,7,14,0.88) 78%),
                    rgba(2,4,10,0.82)
                  `,
                  backdropFilter: 'blur(18px)',
                  boxShadow: `0 40px 120px -48px ${accent.glow}`,
                  opacity: isActive ? 1 : 0,
                  transform: isActive
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : `translate3d(${distanceFromActive < 0 ? '-8%' : '8%'}, 0, 0) scale(0.98)`,
                  transition:
                    'opacity 520ms cubic-bezier(0.16, 1, 0.3, 1), transform 620ms cubic-bezier(0.16, 1, 0.3, 1)',
                  pointerEvents: isActive ? 'auto' : 'none',
                  overflowX: 'hidden',
                  overflowY: 'auto',
                }}
              >
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns:
                      slide.layout === 'profiles'
                        ? '1fr'
                        : { xs: '1fr', lg: 'minmax(0, 1.05fr) minmax(360px, 0.95fr)' },
                    gap: { xs: 2.5, lg: 3 },
                    height: '100%',
                  }}
                >
                  {slide.layout !== 'profiles' && (
                  <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    <Stack direction="row" spacing={1} alignItems="center" sx={buildMotionStyle(isActive, 40)}>
                      <Chip
                        label={slide.eyebrow}
                        sx={{
                          color: accent.solid,
                          bgcolor: accent.soft,
                          border: `1px solid ${accent.border}`,
                          fontFamily: MONO,
                          letterSpacing: 1,
                          textTransform: 'uppercase',
                        }}
                      />
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', opacity: 0.45 }}>
                        {formatSlideNumber(index)} / {String(slideCount).padStart(2, '0')}
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        mt: 2,
                        fontFamily: SERIF,
                        fontStyle: 'italic',
                        fontWeight: 400,
                        fontSize: { xs: '2.3rem', md: '3.3rem', xl: '4rem' },
                        lineHeight: 0.95,
                        maxWidth: 720,
                        ...buildMotionStyle(isActive, 120),
                      }}
                    >
                      {slide.title}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 2,
                        maxWidth: 640,
                        fontSize: { xs: '1rem', md: '1.08rem' },
                        lineHeight: 1.7,
                        opacity: 0.76,
                        ...buildMotionStyle(isActive, 200),
                      }}
                    >
                      {slide.description}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      flexWrap="wrap"
                      useFlexGap
                      sx={{ mt: 2.5, ...buildMotionStyle(isActive, 280) }}
                    >
                      {slide.highlights.map((highlight) => (
                        <Chip
                          key={highlight}
                          label={highlight}
                          sx={{
                            bgcolor: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.08)',
                          }}
                        />
                      ))}
                    </Stack>

                    <Divider sx={{ my: 2.5, borderColor: 'rgba(255,255,255,0.08)' }} />

                    <Stack spacing={1.25} sx={{ ...buildMotionStyle(isActive, 340) }}>
                      {slide.bullets.map((bullet, bulletIndex) => (
                        <Stack
                          key={bullet}
                          direction="row"
                          spacing={1.25}
                          alignItems="flex-start"
                          sx={buildMotionStyle(isActive, 360 + bulletIndex * 90)}
                        >
                          <CheckCircleRoundedIcon
                            sx={{
                              mt: '2px',
                              fontSize: '1rem',
                              color: accent.solid,
                              flexShrink: 0,
                            }}
                          />
                          <Typography sx={{ lineHeight: 1.7, opacity: 0.8 }}>
                            {bullet}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>

                    <Box sx={{ mt: 'auto', pt: 3 }}>
                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={1.5}
                        sx={buildMotionStyle(isActive, 520)}
                      >
                        {slide.stats.map((stat) => (
                          <Box
                            key={stat.label}
                            sx={{
                              flex: 1,
                              minWidth: 0,
                              borderRadius: 2.5,
                              border: '1px solid rgba(255,255,255,0.08)',
                              bgcolor: 'rgba(255,255,255,0.03)',
                              p: 1.75,
                            }}
                          >
                            <Typography
                              sx={{
                                fontFamily: MONO,
                                fontSize: '0.72rem',
                                letterSpacing: 1.5,
                                textTransform: 'uppercase',
                                opacity: 0.45,
                              }}
                            >
                              {stat.label}
                            </Typography>
                            <Typography
                              sx={{
                                mt: 0.8,
                                fontSize: { xs: '1.35rem', md: '1.65rem' },
                                fontWeight: 700,
                              }}
                            >
                              {stat.value}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  </Box>
                  )}

                  <Box
                    sx={{
                      minWidth: 0,
                      borderRadius: 4,
                      border: `1px solid ${accent.border}`,
                      background: 'rgba(4, 7, 14, 0.52)',
                      p: slide.layout === 'profiles'
                        ? { xs: 2, md: 3 }
                        : { xs: 1.5, md: 2.25 },
                      overflow: 'hidden',
                    }}
                  >
                    {renderVisual(slide, accent, isActive, handleRestart)}
                  </Box>
                </Box>
              </Box>
            )
          })}
        </Box>

        {slideCount > 1 && (
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'stretch', md: 'center' }}
            spacing={2}
          >
            <Stack direction="row" spacing={1.25}>
              <Button
                variant="glass"
                startIcon={<ArrowBackRoundedIcon />}
                onClick={handlePrevious}
                disabled={activeSlide === 0}
              >
                Previous
              </Button>
              <Button
                variant="glass"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={handleNext}
                disabled={activeSlide === slideCount - 1}
              >
                Next
              </Button>
            </Stack>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {workshopDeck.slides.map((slide, index) => {
                const isActive = index === activeSlide
                const accent = getAccent(slide.accent)

                return (
                  <Box
                    key={slide.id}
                    component="button"
                    type="button"
                    aria-label={`Go to ${slide.title}`}
                    onClick={() => setActiveSlide(index)}
                    sx={{
                      width: isActive ? 44 : 16,
                      height: 16,
                      borderRadius: 999,
                      border: `1px solid ${isActive ? accent.solid : 'rgba(255,255,255,0.12)'}`,
                      bgcolor: isActive ? accent.soft : 'rgba(255,255,255,0.04)',
                      transition: 'all 280ms ease',
                      cursor: 'pointer',
                    }}
                  />
                )
              })}
            </Stack>
          </Stack>
        )}
      </Container>

      <Footer>
        <Typography variant="caption" sx={{ opacity: 0.5 }}>
          AI workshop deck route. Update the JSON to change the presentation content.
        </Typography>
      </Footer>
    </Box>
  )
}
