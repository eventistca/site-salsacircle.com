// Icons used on the site, from lucide-static. To add one: import it here and add its name
// to the icon options in public/admin/config.yml so it can be picked in the editor.

import Activity from 'lucide-static/icons/activity.svg'
import Bone from 'lucide-static/icons/bone.svg'
import Brain from 'lucide-static/icons/brain.svg'
import CalendarCheck from 'lucide-static/icons/calendar-check.svg'
import Car from 'lucide-static/icons/car.svg'
import CircleDot from 'lucide-static/icons/circle-dot.svg'
import CreditCard from 'lucide-static/icons/credit-card.svg'
import Dumbbell from 'lucide-static/icons/dumbbell.svg'
import FileCheck from 'lucide-static/icons/file-check.svg'
import Footprints from 'lucide-static/icons/footprints.svg'
import GraduationCap from 'lucide-static/icons/graduation-cap.svg'
import House from 'lucide-static/icons/house.svg'
import MapPin from 'lucide-static/icons/map-pin.svg'
import Move from 'lucide-static/icons/move.svg'
import Phone from 'lucide-static/icons/phone.svg'
import Presentation from 'lucide-static/icons/presentation.svg'
import Receipt from 'lucide-static/icons/receipt.svg'
import RotateThreed from 'lucide-static/icons/rotate-3d.svg'
import ScanLine from 'lucide-static/icons/scan-line.svg'
import Stethoscope from 'lucide-static/icons/stethoscope.svg'
import Sunrise from 'lucide-static/icons/sunrise.svg'
import Syringe from 'lucide-static/icons/syringe.svg'
import Trophy from 'lucide-static/icons/trophy.svg'
import Video from 'lucide-static/icons/video.svg'
import Zap from 'lucide-static/icons/zap.svg'

export const icons = {
  'activity': Activity,
  'bone': Bone,
  'brain': Brain,
  'calendar-check': CalendarCheck,
  'car': Car,
  'circle-dot': CircleDot,
  'credit-card': CreditCard,
  'dumbbell': Dumbbell,
  'file-check': FileCheck,
  'footprints': Footprints,
  'graduation-cap': GraduationCap,
  'house': House,
  'map-pin': MapPin,
  'move': Move,
  'phone': Phone,
  'presentation': Presentation,
  'receipt': Receipt,
  'rotate-3d': RotateThreed,
  'scan-line': ScanLine,
  'stethoscope': Stethoscope,
  'sunrise': Sunrise,
  'syringe': Syringe,
  'trophy': Trophy,
  'video': Video,
  'zap': Zap,
}

export type IconName = keyof typeof icons
