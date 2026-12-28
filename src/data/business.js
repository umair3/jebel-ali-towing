const phonePattern = /^\+971[1-9]\d{7,8}$/;
const phone = import.meta.env.PUBLIC_PHONE || '';
const whatsapp = import.meta.env.PUBLIC_WHATSAPP || '';

for (const [name, value] of [['PUBLIC_PHONE', phone], ['PUBLIC_WHATSAPP', whatsapp]]) {
  if (value && !phonePattern.test(value)) throw new Error(`${name} must be a UAE number beginning +971, with no spaces.`);
}

export const business = {
  name: 'Jebel Ali Towing',
  phone,
  whatsapp,
  responseTime: import.meta.env.PUBLIC_RESPONSE_TIME || '',
  // Add only owned truck photos and genuine customer reviews with permission.
  photos: [],
  reviews: [],
};

export const areas = [
  { slug: 'jebel-ali-industrial-area-1', name: 'Jebel Ali Industrial Area 1', description: 'Breakdown recovery for industrial access roads, workshops and commercial premises.', detail: 'Share the street, nearest warehouse or workshop and an accessible meeting point. Tell dispatch if you have a loaded van or commercial vehicle so the right recovery equipment can be confirmed.' },
  { slug: 'jebel-ali-industrial-area-2', name: 'Jebel Ali Industrial Area 2', description: 'Towing and roadside help around warehouses, yards and industrial routes.', detail: 'Send your warehouse or yard pin and explain whether the vehicle is inside a loading area. Confirm vehicle dimensions, load and access restrictions before a recovery vehicle is dispatched.' },
  { slug: 'jafza', name: 'JAFZA', description: 'Breakdown assistance for logistics fleets, commercial vans and vehicles in Jebel Ali Free Zone.', detail: 'Share your gate, company or warehouse location and any visitor-entry requirements. Recovery inside JAFZA depends on access approval; dispatch will confirm entry and suitable equipment for your vehicle.' },
  { slug: 'jebel-ali-village', name: 'Jebel Ali Village', description: 'Local towing, battery assistance and flat tire help for residential breakdowns.', detail: 'Send your community entrance and parking location. For basement or covered parking, provide the height clearance and whether the vehicle can roll before requesting a flatbed.' },
  { slug: 'discovery-gardens', name: 'Discovery Gardens', description: 'Roadside assistance for parked cars and commuter breakdowns around Discovery Gardens.', detail: 'Share your building cluster, parking bay and nearest entrance. Tell dispatch whether a battery jump-start, tire change or transport to a garage is needed.' },
  { slug: 'al-furjan', name: 'Al Furjan', description: 'Car recovery and roadside help around Al Furjan homes and commuter routes.', detail: 'Send a villa, building or road pin with the nearest accessible entrance. Mention underground parking, low clearance or a locked wheel so dispatch can assess safe recovery options.' },
  { slug: 'ibn-battuta', name: 'Ibn Battuta', description: 'Towing and breakdown assistance around Ibn Battuta and nearby commuter connections.', detail: 'Give the parking zone, entrance and level rather than only the mall name. If you are on an adjoining road, share your direction of travel and a safe location pin.' },
  { slug: 'sheikh-zayed-road-e11', name: 'Sheikh Zayed Road (E11)', description: 'Flatbed towing and breakdown recovery near the Jebel Ali exits of E11.', detail: 'Send the nearest exit, direction of travel and a WhatsApp pin. Do not walk along the carriageway to find a landmark. Tell dispatch whether you are on the shoulder or in a live traffic lane.' },
  { slug: 'sheikh-mohammed-bin-zayed-road-e311', name: 'Sheikh Mohammed Bin Zayed Road (E311)', description: 'Vehicle recovery near the Jebel Ali connections and exits of E311.', detail: 'Confirm your direction, nearest exit and vehicle type. A location pin helps distinguish parallel roads and ramps; dispatch will confirm access and an arrival estimate for your exact location.' },
];

export const services = [
  { slug: 'flatbed-towing', name: 'Flatbed towing', description: 'Vehicle transport with all four wheels off the road.', detail: 'Ask for a flatbed for cars, SUVs, luxury and low-clearance vehicles. Tell dispatch the model, ground clearance and whether the wheels roll so loading equipment and suitability can be confirmed.' },
  { slug: 'wheel-lift-towing', name: 'Wheel-lift towing', description: 'Recovery options for suitable vehicles and access conditions.', detail: 'Dispatch will assess whether a wheel-lift is suitable for your drivetrain and vehicle condition. Mention all-wheel drive, transmission issues or locked wheels; a flatbed may be required instead.' },
  { slug: 'battery-jump-start', name: 'Battery jump-start', description: 'Roadside starting assistance for a flat vehicle battery.', detail: 'Share your vehicle model, location and dashboard symptoms. Mention hybrids or electric vehicles so the correct manufacturer-safe starting procedure can be assessed. A jump-start does not replace battery diagnosis.' },
  { slug: 'flat-tire-change', name: 'Flat tire change', description: 'Help fitting a usable spare when conditions allow.', detail: 'Tell dispatch whether you have an inflated spare wheel and the locking wheel-nut key. If the tire cannot be changed safely at your location, request transport to a tire shop instead.' },
  { slug: 'lockout-assistance', name: 'Lockout assistance', description: 'Help assessing options when keys are locked inside.', detail: 'Confirm your vehicle model and where the keys are. Proof of ownership may be required. Dispatch will confirm whether suitable assistance is available; do not force windows or door locks.' },
  { slug: 'winch-sand-recovery', name: 'Winch & sand recovery', description: 'Recovery assessment for stuck and off-road vehicles.', detail: 'Send a pin, photos of the terrain and the vehicle model. Stop spinning the wheels and explain how deeply the vehicle is stuck. Access, recovery points and equipment must be assessed before winching.' },
  { slug: 'accident-recovery', name: 'Accident recovery', description: 'Vehicle transport after an incident when the scene is cleared.', detail: 'Call UAE emergency services on 999 if anyone is injured or in immediate danger. Arrange towing after police clearance where required. Tell dispatch about damaged wheels, leaking fluids or blocked access.' },
  { slug: 'commercial-vehicle-recovery', name: 'Commercial vehicle recovery', description: 'Recovery enquiries for vans, trucks and logistics fleets.', detail: 'Provide vehicle weight, dimensions, load and destination. Truck recovery requires suitable capacity and access; dispatch must confirm equipment availability before accepting the job.' },
];
