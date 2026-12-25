/* Checklist data.
   One item per line: "Item | Action". "# " starts a heading. "! " marks an immediate-action item.
   {key} is filled from the aircraft's own numbers, so one correction updates every list. */
const L=(id,name,text,alt)=>({id,name,text:text.trim(),alt:!!alt});

/* ---------- Carbureted Cessnas: 150M, 152, 172M ---------- */
function cessna(o){const big=o.big;return{
normal:[
L('cabin','Preflight: cabin',`
Documents: airworthiness, registration, operating limits, weight and balance | On board
Inspections and open squawks | Checked
Hobbs and tach | Recorded
Control lock | Removed
Ignition | Off, key out
Avionics and electrical | Off
Master | On
Fuel gauges | Checked
Exterior lights and pitot heat | Checked as needed
Flaps | Down
Master | Off
Fuel ${big?'selector | Both':'shutoff valve | On'}
Fire extinguisher | Charged and secure
`),
L('walk','Preflight: walkaround',`
# Tail
Tail tie-down and gust lock | Removed
Rudder, elevator and trim tab | Free, hinges secure
# Right wing
Flap and aileron | Secure, free, hinges good
Wing tie-down | Removed
Tire, brake and brake line | Checked
Fuel sump | Drained, clean, correct color
Fuel quantity | Confirmed by sight or dipstick
Fuel cap | Secure
# Nose
Engine oil | {oil}
Fuel strainer | Drained, clean
Propeller and spinner | No nicks, secure
Air inlets, filter and carb air | Clear
Nose strut and tire | Checked
Static port | Clear
Nose tie-down, towbar and chocks | Removed
# Left wing
Fuel quantity | Confirmed by sight or dipstick
Fuel cap | Secure
Fuel sump | Drained, clean, correct color
Tire, brake and brake line | Checked
Pitot cover | Removed, tube clear
Fuel tank vent | Clear
Stall warning | Checked
Wing tie-down | Removed
Aileron and flap | Secure, free, hinges good
# Last look
Step back: caps, covers, chocks, ties, towbar, leaks | All clear
`),
L('before','Before start',`
Preflight | Complete
Passenger briefing | Complete
Seats, belts and harnesses | Adjusted and locked
Fuel ${big?'selector | Both':'shutoff valve | On'}
Avionics and electrical | Off
Circuit breakers | In
Brakes | Tested and held
`),
L('start','Engine start',`
Mixture | Rich
Carb heat | Cold
Primer | As required, none if warm, then locked
Throttle | Open about 1/8 inch
Master | On
Beacon | On
Propeller area | "Clear!" and look
Ignition | Start, release when running
Throttle | 1000 RPM or less
Oil pressure | Green within 30 seconds
`),
L('taxi','After start and taxi',`
Ammeter | Charging
Flaps | Up
Avionics | On
Transponder | ALT, code set
Weather and altimeter | Received and set
Mixture | Leaned for taxi
Brakes | Tested
Flight instruments in turns | Checked
Controls for wind | Positioned
`),
L('runup','Run-up',`
Brakes | Hold, nosewheel straight
Cabin doors and windows | Closed and latched
Flight controls | Free and correct
Flight instruments | Set
Fuel ${big?'selector | Both':'shutoff valve | On'}
Mixture | Rich, or set for density altitude
Elevator trim | Takeoff
Primer | In and locked
Throttle | {runup}
Magnetos | Max drop {magdrop}, max difference {magdiff}
Carb heat | RPM drops, then cold
Engine instruments and ammeter | Checked
Suction | In green
Throttle | Idle check, then 1000 RPM or less
Throttle friction | Set
`),
L('ready','Before takeoff',`
Takeoff briefing | Complete
Flaps | Set for takeoff
Carb heat | Cold
Mixture | Rich, or set for density altitude
Trim | Takeoff
Seats, belts, doors and windows | Secure
Radios and transponder | Set, ALT
Lights | On
Heading indicator | Matches compass and runway
Final approach and runway | Clear
`),
L('tonorm','Normal takeoff',`
Flaps | ${o.toflap}
Carb heat | Cold
Throttle | Full, smoothly
Engine instruments | Green, RPM normal
Airspeed | Alive
Lift nosewheel | {vr}
Climb | {climb}
`),
L('toshort','Short-field takeoff',`
Flaps | ${o.shortflap}
Carb heat | Cold
Brakes | Hold
Throttle | Full
Mixture | Rich, or leaned for max RPM above 3,000 ft
Brakes | Release
Elevator | Slightly tail low
Climb until clear of obstacles | {vsf}
Then | Accelerate, flaps up slowly
`,1),
L('tosoft','Soft-field takeoff',`
Flaps | 10°
Elevator | Full aft while taxiing on
Keep rolling | Do not stop on the soft surface
Throttle | Full, smoothly
Nosewheel | Hold light
Lift off | Lowest safe speed
Ground effect | Level off, accelerate
Climb | {vx} with obstacle, {vy} without
Flaps | Up when safe
`,1),
L('climb','Climb',`
Airspeed | {vy} for best rate, then {climb}
Flaps | Up
Throttle | Full
Mixture | Rich, lean above 3,000 ft as needed
Engine instruments | Green
Landing light | As needed
`),
L('cruise','Cruise',`
Power | Set from performance table
Trim | Set
Mixture | Leaned
Engine instruments | Green
Heading indicator | Reset to compass
Fuel used against plan | Checked every 30 minutes
Carb ice | Checked
`),
L('descent','Descent',`
Weather and runway | Received
Altimeter | Set
Mixture | Enriched as you descend
Carb heat | As needed
Power | Keep the engine warm
Arrival briefing | Complete
`),
L('beforeldg','Before landing',`
Seats, belts and harnesses | Secure
Fuel ${big?'selector | Both':'shutoff valve | On'}
Mixture | Rich
Carb heat | Full on before closing throttle
Landing light | On
Brakes | Pedals firm
`),
L('ldnorm','Normal landing',`
Airspeed, flaps up | {appup}
Flaps | As needed, below {vfe}
Airspeed, flaps down | {appdn}
Touchdown | Main wheels first
Landing roll | Lower the nose gently
Brakes | Minimum needed
`),
L('ldshort','Short-field landing',`
Flaps | ${o.full}, below {vfe}
Final approach | {short}
Power | Idle once clear of obstacle
Touchdown | Main wheels first
Flaps | Up once rolling
Brakes | Heavy, no skid
Elevator | Full aft
`,1),
L('ldsoft','Soft-field landing',`
Flaps | As needed
Final approach | {appdn}
Power | A little, through the flare
Touchdown | Softly, mains first
Nosewheel | Hold off
Elevator | Full aft
Brakes | Avoid
`,1),
L('goaround','Go-around',`
! Throttle | Full
! Carb heat | Cold
! Flaps | 20°
Climb | {ga}
Flaps | Up slowly once clear and climbing
Radio | Announce the go-around
`,1),
L('after','After landing',`
Clear of runway | Stop past the hold line
Flaps | Up
Carb heat | Cold
Landing light and strobes | As needed
Trim | Takeoff
Mixture | Leaned for taxi
`),
L('shutdown','Shutdown and secure',`
Parking brake | Set
121.5 MHz | Checked for ELT
Avionics and electrical | Off
Throttle | 1000 RPM
Mixture | Idle cut-off
Ignition | Off, key out
Master | Off
${big?'Fuel selector | Left or Right':'Fuel | Quantity noted'}
Control lock | Installed
Hobbs and tach | Recorded
Tie-downs, chocks, pitot cover | Installed
Squawks | Reported
Flight plan | Closed
`)],
emerg:[
L('eftoroll','Engine failure: takeoff roll',`
! Throttle | Idle
! Brakes | Apply
Flaps | Up
Mixture | Idle cut-off
Ignition | Off
Master | Off
`),
L('efto','Engine failure: after takeoff',`
! Airspeed | {eft}, nose down now
! Landing spot | Straight ahead, shallow turns only
Mixture | Idle cut-off
Fuel | Off
Ignition | Off
Flaps | As needed
Master | Off
Doors | Unlatched
`),
L('efflt','Engine failure: in flight',`
! Airspeed | {glide}
! Landing spot | Choose it, turn toward it
! Carb heat | On
! Fuel ${big?'selector | Both':'shutoff valve | On'}
! Mixture | Rich
Primer | In and locked
Ignition | Both, then try left and right
Prop stopped | Starter
Radio | Mayday, current frequency or 121.5
Transponder | 7700
No restart | Go to Forced landing
`),
L('forced','Forced landing, no power',`
Airspeed, flaps up | {fup}
Radio and transponder | Mayday 121.5, 7700
Seats, belts, loose items | Secure
Mixture | Idle cut-off
Fuel | Off
Ignition | Off
Flaps | As needed, full when field is made
Airspeed, flaps down | {fdn}
Master | Off once flaps are set
Doors | Unlatched
Touchdown | Slightly tail low
Brakes | Heavy
`),
L('precaut','Precautionary landing, with power',`
Flaps | 20°
Airspeed | {precaut}
Field | Fly over, check wires and surface
Avionics and electrical | Off
Flaps on final | ${o.full}
Airspeed | {precaut}
Doors | Unlatched
Master | Off before touchdown
Touchdown | Slightly tail low
Ignition | Off
Brakes | Heavy
`),
L('firestart','Fire during start',`
! Starter | Keep cranking
# If it starts
Throttle | 1700 RPM for a few minutes
Engine | Shut down and inspect
# If it does not start
Throttle | Full open
Mixture | Idle cut-off
Starter | Keep cranking
Fuel | Off
Ignition and master | Off
Everyone | Out, clear of the airplane
Extinguisher | Use it if safe
`),
L('fireflt','Engine fire in flight',`
! Mixture | Idle cut-off
! Fuel | Off
! Master | Off
Cabin heat and air | Off, except wing root vents
Airspeed | {vfire}, faster if the fire persists
Engine | Do not restart
Next | Forced landing, no power
`),
L('fireelec','Electrical fire or smoke',`
! Master | Off
! All switches except ignition | Off
Vents and cabin air | Closed until fire is out
Extinguisher | Use if needed
Cabin | Ventilate once fire is out
# Only if you must have power
Circuit breakers | Look, do not reset
Master | On
Switches | One at a time, wait between each
Land | As soon as possible
`),
L('elec','Alternator or electrical failure',`
Ammeter or low-voltage light | Confirm the failure
Nonessential equipment | Off
Alternator breaker | Check in
Master | Off both sides, then on
Fault cleared | Continue, watch closely
Fault still there | Alternator off
Land | As soon as practical
Plan for | No radio, no flaps, no lights
`),
L('rough','Rough engine or carb ice',`
! Carb heat | Full on, expect it to run rougher first
Throttle | Increase
Mixture | Adjust for smoothest
Fuel ${big?'selector | Both':'shutoff valve | On'}
Primer | In and locked
Ignition | Try left, right, back to both
Still rough | Land at the nearest airport
`),
L('oilp','Low oil pressure',`
Oil temperature | Check it against the pressure
Temperature normal | Land at the nearest airport and inspect
Temperature rising | Reduce power now
Landing spot | Choose one, engine may stop
Power | Minimum to reach the spot
`),
L('spin','Spin recovery',`
! Throttle | Idle
! Ailerons | Neutral
! Rudder | Full opposite the spin
! Elevator | Briskly forward to break the stall
Hold | Until rotation stops
Rudder | Neutral
Elevator | Smoothly out of the dive
`),
L('ditch','Ditching',`
Radio and transponder | Mayday 121.5, 7700
Heavy items | Secure or jettison
Life vests | On, not inflated
Approach | Into strong wind, or parallel to swells
Flaps | ${o.full}
Descent | 300 ft per minute at {precaut}
Doors | Unlatched
Touchdown | Level, no flare
Evacuate | Open window if door is held by water
Vests and raft | Inflate outside
`)]}}

/* ---------- Piper PA-28-180 ---------- */
const piper={
normal:[
L('cabin','Preflight: cabin',`
Documents: airworthiness, registration, operating limits, weight and balance | On board
Inspections and open squawks | Checked
Hobbs and tach | Recorded
Control lock pin | Removed
Ignition | Off
Avionics and electrical | Off
Master | On
Fuel gauges | Both tanks checked
Exterior lights and stall warning | Checked
Master | Off
Flaps | Check 10°, 25°, 40°, then up and locked
Fire extinguisher | Charged and secure
`),
L('walk','Preflight: walkaround',`
# Right wing
Flap and aileron | Hinges secure, free
Fuel tank | Quantity seen, cap secure
Fuel sump and vent | Drained clean, vent open
Tie-down and chock | Removed
Main strut | About 4.5 inches
Tire and brake | Checked
# Nose
Windshield | Clean
Engine oil | {oil}
Cowling | Latched
Propeller and spinner | No nicks, secure
Air inlets | Clear
Nose strut | About 3.25 inches
Tire | Checked
Fuel strainer, left side | Drained, clean
# Left wing
Fuel tank | Quantity seen, cap secure
Fuel sump and vent | Drained clean, vent open
Tie-down and chock | Removed
Main strut | About 4.5 inches
Tire and brake | Checked
Pitot and static mast | Cover off, clear
Stall warning tab | Free
Aileron and flap | Hinges secure, free
# Tail
Stabilator and trim | Free, hinges secure
Rudder | Hinges secure
Tail tie-down | Removed
Baggage door | Latched
# Last look
Step back: caps, covers, chocks, ties, towbar, leaks | All clear
`),
L('before','Before start',`
Preflight | Complete
Passenger briefing, including the one door | Complete
Seats, belts and harnesses | Adjusted and locked
Door | Both latches closed
Parking brake | Set
Circuit breakers | In
Avionics | Off
Carb heat | Full cold
Fuel selector | Fullest tank
`),
L('start','Engine start: cold',`
Throttle | Open about 1/4 inch
Master | On
Beacon | On
Electric fuel pump | On
Mixture | Full rich
Propeller area | "Clear!" and look
Starter | Engage
No start in 5 to 10 seconds | Stop, prime 1 to 3 strokes, try again
Primer | Locked
Throttle | 800 RPM when firing evenly
Oil pressure | Up within 30 seconds
Starter limit | 30 seconds, then rest 2 minutes
`),
L('starthot','Engine start: hot',`
Throttle | Open about 1/2 inch
Master | On
Electric fuel pump | On
Mixture | Idle cut-off
Propeller area | "Clear!" and look
Starter | Engage
Engine fires | Mixture rich
Throttle | 800 RPM
Oil pressure | Up within 30 seconds
`,1),
L('startflood','Engine start: flooded',`
Throttle | Full open
Master | On
Electric fuel pump | Off
Mixture | Idle cut-off
Propeller area | "Clear!" and look
Starter | Engage
Engine fires | Mixture rich, throttle back
Oil pressure | Up within 30 seconds
`,1),
L('taxi','After start and taxi',`
Electric fuel pump | Off, fuel pressure holds
Alternator output | Checked
Flaps | Up
Avionics | On
Transponder | ALT, code set
Weather and altimeter | Received and set
Mixture | Leaned for taxi
Brakes | Tested
Flight instruments in turns | Checked
`),
L('runup','Run-up',`
Parking brake | Set
Flight controls | Free and correct
Flight instruments | Set
Mixture | Rich, or set for density altitude
Throttle | {runup}
Magnetos | Max drop {magdrop}, max difference {magdiff}
Vacuum | 5.0 inches, plus or minus 0.1
Oil temperature and pressure | Green
Carb heat | RPM drops, then cold
Alternator output | Checked
Fuel selector | Switch tanks, engine runs smoothly
Throttle | Idle check, then 1000 RPM
Throttle friction | Set
`),
L('ready','Before takeoff',`
Takeoff briefing | Complete
Fuel selector | Fullest tank
Electric fuel pump | On
Fuel pressure | Green
Carb heat | Cold
Mixture | Rich, or set for density altitude
Primer | Locked
Flaps | Set for takeoff
Trim | Slightly aft of neutral
Seats, belts and harnesses | Secure
Door | Both latches closed
Radios and transponder | Set, ALT
Lights | On
Heading indicator | Matches compass and runway
Final approach and runway | Clear
`),
L('tonorm','Normal takeoff',`
Flaps | Up
Throttle | Full, smoothly
Engine instruments | Green, RPM normal
Airspeed | Alive
Rotate | {vr}
Climb | {vy}
`),
L('toshort','Short-field takeoff',`
Flaps | 25°, second notch
Brakes | Hold
Throttle | Full
Brakes | Release
Rotate | {vr}
Climb until clear of obstacles | {vx}
Then | {vy}
Flaps | Up slowly, one notch at a time
`,1),
L('tosoft','Soft-field takeoff',`
Flaps | 25°, second notch
Control wheel | Full aft while taxiing on
Keep rolling | Do not stop on the soft surface
Throttle | Full, smoothly
Nosewheel | Hold light
Lift off | Lowest safe speed
Ground effect | Level off, accelerate
Climb | {vx} with obstacle, {vy} without
Flaps | Up slowly, one notch at a time
`,1),
L('climb','Climb',`
Airspeed | {vy}, then {climb} en route
Flaps | Up
Electric fuel pump | Off at a safe altitude
Fuel pressure | Holds
Mixture | Rich, lean above 5,000 ft
Engine instruments | Green
`),
L('cruise','Cruise',`
Power | 75% or less
Trim | Set
Mixture | Leaned
Engine instruments and fuel pressure | Green
Fuel tank and time | Noted
Heading indicator | Reset to compass
# Every tank change
Electric fuel pump | On
Fuel selector | Other tank, click into place
Fuel pressure | Green
Electric fuel pump | Off, pressure holds
`),
L('descent','Descent',`
Weather and runway | Received
Altimeter | Set
Mixture | Enriched as you descend
Carb heat | Only if icing is indicated
Fuel selector | Fullest tank
Arrival briefing | Complete
`),
L('beforeldg','Before landing',`
Seats, belts and harnesses | Secure
Fuel selector | Fullest tank
Electric fuel pump | On
Fuel pressure | Green
Mixture | Rich
Carb heat | Only if icing is indicated
Landing light | On
Brakes | Pedals firm
`),
L('ldnorm','Normal landing',`
Airspeed, flaps up | {appup}
Flaps | As needed, below {vfe}
Each notch of flap | 3 mph slower
Airspeed, full flaps | {appdn}
Touchdown | Main wheels first
Landing roll | Lower the nose gently
Brakes | Minimum needed
`),
L('ldshort','Short-field landing',`
Flaps | 40°, below {vfe}
Final approach | {short}
Power | Idle once clear of obstacle
Touchdown | Main wheels first
Flaps | Up before braking
Brakes | Firm, no skid
Control wheel | Full aft
`,1),
L('ldsoft','Soft-field landing',`
Flaps | 40°
Final approach | {appdn}
Power | A little, through the flare
Touchdown | Softly, mains first
Nosewheel | Hold off
Brakes | Avoid
`,1),
L('goaround','Go-around',`
! Throttle | Full
! Carb heat | Cold
! Pitch | Stop the descent, then climb
Flaps | Up slowly, one notch at a time
Climb | {ga}
Radio | Announce the go-around
`,1),
L('after','After landing',`
Clear of runway | Stop past the hold line
Flaps | Up
Electric fuel pump | Off
Carb heat | Cold
Landing light and strobes | As needed
Mixture | Leaned for taxi
`),
L('shutdown','Shutdown and secure',`
Flaps | Up
Electric fuel pump | Off
121.5 MHz | Checked for ELT
Radios and electrical | Off
Throttle | Full aft
Mixture | Idle cut-off
Magnetos | Off, key out
Master | Off
Parking brake | Set
Control wheel | Secured with belt
Hobbs and tach | Recorded
Tie-downs, chocks, pitot cover | Installed
Squawks | Reported
Flight plan | Closed
`)],
emerg:[
L('eftoroll','Engine failure: takeoff roll',`
! Throttle | Idle
! Brakes | Apply
Flaps | Up
Mixture | Idle cut-off
Fuel selector | Off
Ignition and master | Off
`),
L('efto','Engine failure: after takeoff',`
! Airspeed | {eft}, nose down now
! Landing spot | Straight ahead, shallow turns only
# If altitude permits
Fuel selector | Other tank
Electric fuel pump | On
Mixture | Rich
Carb heat | On
# If not
Flaps | Full for touchdown
Mixture | Idle cut-off
Fuel selector | Off
Ignition and master | Off
Door | Unlatched
`),
L('efflt','Engine failure: in flight',`
! Airspeed | {glide}
! Landing spot | Choose it, turn toward it
! Fuel selector | Other tank
! Electric fuel pump | On
! Mixture | Rich
! Carb heat | On
Gauges | Look for the cause
Primer | Locked
Ignition | Left, right, then both
Throttle and mixture | Try other settings
Power may take up to 10 seconds | Wait after a tank change
Radio | Mayday, current frequency or 121.5
Transponder | 7700
No restart | Go to Forced landing
`),
L('forced','Forced landing, no power',`
Airspeed | {glide}
Aim | About 1,000 ft above the field on downwind
Radio and transponder | Mayday 121.5, 7700
Seats, belts, loose items | Secure
# When committed
Ignition | Off
Master | Off
Fuel selector | Off
Mixture | Idle cut-off
Flaps | Full
Door | Unlatched
Touchdown | Lowest safe speed
`),
L('firestart','Fire during start',`
! Mixture | Idle cut-off
! Throttle | Open
! Starter | Keep cranking
# If it lasts more than a few seconds
Fuel selector | Off
Ignition and master | Off
Everyone | Out, clear of the airplane
Extinguisher | Use it if safe
`),
L('fireflt','Engine fire in flight',`
! Fuel selector | Off
! Throttle | Closed
! Mixture | Idle cut-off
Electric fuel pump | Off
Heater and defroster | Off
Engine | Do not restart
Next | Forced landing, no power
`),
L('fireelec','Electrical fire or smoke',`
! Master | Off
! Vents | Open
! Cabin heat | Off
Extinguisher | Use if needed
Land | As soon as possible
`),
L('elec','Alternator failure',`
Ammeter | Turn on a load, confirm zero output
Electrical load | Reduce
Alternator breakers | Check in
Alternator switch | Off 1 second, then on
No output | Alternator off, minimum load
Land | As soon as practical
Plan for | No radio, no lights, no electric fuel pump
`),
L('fuelp','Low fuel pressure',`
! Electric fuel pump | On
! Fuel selector | Tank with fuel, in its detent
Fuel pressure | Watch for recovery
Engine-driven pump suspected | Leave electric pump on
Land | As soon as practical
`),
L('rough','Rough engine or carb ice',`
! Carb heat | Full on, expect it to run rougher first
Mixture | Adjust for smoothest
Electric fuel pump | On
Fuel selector | Other tank
Ignition | Try left, right, back to both
Still rough | Land at the nearest airport
`),
L('oilp','Low oil pressure',`
Oil temperature | Check it against the pressure
Partial loss | Land as soon as possible
Complete loss | Head to the nearest airport now
Landing spot | Keep one in reach, engine may stop
`),
L('door','Door open in flight',`
! Fly the airplane | It will fly with the door open
Airspeed | Slow to 100 mph
Cabin vents | Close
Storm window | Open
Top latch open | Latch it
Bottom latch open | Open top latch, push door out, pull shut, latch
Not closing | Land normally, fix on the ground
`),
L('spin','Spin recovery',`
! Throttle | Idle
! Rudder | Full opposite the spin
! Control wheel | Full forward
Hold | Until rotation stops
Rudder | Neutral
Control wheel | Smoothly back to level flight
Intentional spins | Prohibited in this airplane
`),
L('ditch','Ditching',`
Radio and transponder | Mayday 121.5, 7700
Heavy items | Secure or jettison
Life vests | On, not inflated
Approach | Into strong wind, or parallel to swells
Flaps | 40°
Descent | 300 ft per minute with power if you have it
Door | Unlatched
Touchdown | Level, no flare
Evacuate | Over the right wing
Vests and raft | Inflate outside
`)]};

/* ---------- 172S G1000 (simulator) ---------- */
const s172={
normal:[
L('cabin','Preflight: cabin',`
Documents and POH | On board
Hobbs and tach | Recorded
Control lock | Removed
Magnetos | Off
Avionics, bus 1 and bus 2 | Off
Master | On
PFD | On
Fuel quantity | Checked
LOW FUEL and LOW VACUUM alerts | Checked
Avionics cooling fans | Heard
Pitot heat and lights | Checked
Flaps | Full down
Master | Off
Fuel selector | Both
Fuel shutoff valve | On, pushed in
`),
L('walk','Preflight: walkaround',`
# Tail
Tail tie-down and gust lock | Removed
Control surfaces and trim tab | Free, secure
# Right wing
Flap and aileron | Free, secure
Tie-down | Removed
Tire and brake | Checked
Fuel sumps | Drained, clean
Fuel quantity and cap | Seen, secure
# Nose
Engine oil | {oil}
Fuel drains under cowl | Drained, clean
Propeller and spinner | Good
Air inlets and filter | Clear
Nose strut and tire | Checked
Static port | Clear
# Left wing
Fuel quantity and cap | Seen, secure
Fuel sumps | Drained, clean
Pitot cover | Removed
Fuel vent and stall warning | Clear
Tie-down | Removed
Tire and brake | Checked
Aileron and flap | Free, secure
`),
L('before','Before start',`
Preflight and passenger briefing | Complete
Seats and belts | Adjusted and locked
Brakes | Tested and set
Circuit breakers | In
Electrical equipment | Off
Avionics, bus 1 and bus 2 | Off
Fuel selector | Both
Fuel shutoff valve | On, pushed in
`),
L('start','Engine start',`
Throttle | Open 1/4 inch
Mixture | Idle cut-off
Standby battery | Test 10 seconds, then ARM
Engine display | No red X
BUS E volts | 24 or more
M BUS volts | 1.5 or less
BATT S amps | Discharge
Propeller area | "Clear!" and look
Master | On
Beacon | On
# Prime, cold engine only
Fuel pump | On
Mixture | Rich until fuel flow is steady, 3 to 5 seconds
Mixture | Idle cut-off
Fuel pump | Off
# Start
Magnetos | Start
Engine fires | Mixture to rich
Oil pressure | Green within 30 to 60 seconds
Amps, M BATT and BATT S | Positive
LOW VOLTS | Off
Avionics, bus 1 and bus 2 | On
`),
L('startflood','Engine start: flooded',`
Mixture | Idle cut-off
Throttle | Half open or more
Fuel pump | Off
Propeller area | "Clear!" and look
Magnetos | Start
Engine fires | Mixture to rich, throttle idle
Oil pressure | Green within 30 to 60 seconds
`,1),
L('taxi','After start and taxi',`
Flaps | Up
Mixture | Leaned for taxi
G1000 databases | Reviewed, ENT
Weather and altimeters | Received, PFD and standby set
Flight plan | Loaded
Transponder | Code set, ALT
Brakes | Tested
Flight instruments in turns | Checked
`),
L('runup','Run-up',`
Parking brake | Set
Seats, belts, doors | Secure
Flight controls | Free and correct
PFD | No red X
Altimeters | PFD and standby set
Fuel quantity | Checked
Mixture | Rich
Fuel selector | Both
Autopilot | Engage, overpower, disconnect
Trim | Takeoff
Throttle | {runup}
Magnetos | Max drop {magdrop}, max difference {magdiff}
Vacuum, engine and electrical | Green
Annunciators | None showing
Throttle | Idle check, then 1000 RPM
Throttle friction | Set
`),
L('ready','Before takeoff',`
Takeoff briefing | Complete
Radios, nav source and transponder | Set
Flaps | Up to 10°
Trim | Takeoff
Mixture | Rich, or set for density altitude
Cabin 12V power | Off
Autopilot | Off
Doors and windows | Closed and locked
Strobes and landing light | On
Brakes | Released
Final approach and runway | Clear
`),
L('tonorm','Normal takeoff',`
Flaps | Up to 10°
Throttle | Full, smoothly
Engine instruments | Green
Airspeed | Alive
Lift nosewheel | {vr}
Climb | 70 to 80 KIAS
Flaps | Up at a safe altitude
`),
L('toshort','Short-field takeoff',`
Flaps | 10°
Brakes | Hold
Throttle | Full
Mixture | Rich, or leaned for max RPM above 3,000 ft
Brakes | Release
Elevator | Slightly tail low
Climb until clear of obstacles | {vsf}
Flaps | Up slowly above 60 KIAS
`,1),
L('tosoft','Soft-field takeoff',`
Flaps | 10°
Elevator | Full aft while taxiing on
Keep rolling | Do not stop on the soft surface
Throttle | Full, smoothly
Lift off | Lowest safe speed
Ground effect | Level off, accelerate
Climb | {vx} with obstacle, {vy} without
Flaps | Up slowly above 60 KIAS
`,1),
L('climb','Climb',`
Airspeed | {climb}
Throttle | Full
Mixture | Rich, lean above 3,000 ft
Engine instruments | Green
`),
L('cruise','Cruise',`
Power | 2100 to 2700 RPM, 75% or less
Trim | Set
Mixture | Leaned
Engine page | Green
Fuel used against plan | Checked every 30 minutes
Fuel selector | Both
`),
L('descent','Descent',`
Weather and runway | Received
Altimeters | PFD and standby set
Power and mixture | Set, enriched as you descend
Nav source | Selected
Fuel selector | Both
Arrival briefing | Complete
`),
L('beforeldg','Before landing',`
Seats and belts | Secure
Fuel selector | Both
Mixture | Rich
Landing and taxi lights | On
Autopilot | Off
Cabin 12V power | Off
Brakes | Pedals firm
`),
L('ldnorm','Normal landing',`
Airspeed, flaps up | {appup}
Flaps | 10° below {vfe10}, full below {vfe}
Airspeed, full flaps | {appdn}
Touchdown | Main wheels first
Landing roll | Lower the nose gently
Brakes | Minimum needed
`),
L('ldshort','Short-field landing',`
Flaps | Full, below {vfe}
Final approach | {short}
Power | Idle once clear of obstacle
Touchdown | Main wheels first
Brakes | Heavy, no skid
Flaps | Up
`,1),
L('goaround','Go-around',`
! Throttle | Full
! Flaps | 20°
Climb | {ga}
Flaps | 10° when clear, then up above 65 KIAS
Radio | Announce the go-around
`,1),
L('after','After landing',`
Clear of runway | Stop past the hold line
Flaps | Up
Landing light and strobes | As needed
Mixture | Leaned for taxi
`),
L('shutdown','Shutdown and secure',`
Parking brake | Set
Throttle | Idle
Electrical equipment | Off
Avionics, bus 1 and bus 2 | Off
Mixture | Idle cut-off
Magnetos | Off
Master | Off
Standby battery | Off
Control lock | Installed
Fuel selector | Left or Right
Hobbs and tach | Recorded
`)],
emerg:[
L('eftoroll','Engine failure: takeoff roll',`
! Throttle | Idle
! Brakes | Apply
Flaps | Up
Mixture | Idle cut-off
Magnetos | Off
Standby battery and master | Off
`),
L('efto','Engine failure: after takeoff',`
! Airspeed | {fup} flaps up, {fdn} flaps down
! Landing spot | Straight ahead, shallow turns only
Mixture | Idle cut-off
Fuel shutoff valve | Off, pulled out
Magnetos | Off
Flaps | As needed
Standby battery and master | Off
Door | Unlatched
`),
L('efflt','Engine failure: in flight',`
! Airspeed | {glide}
! Landing spot | Choose it, turn toward it
! Fuel shutoff valve | On, pushed in
! Fuel selector | Both
! Fuel pump | On
! Mixture | Rich
Magnetos | Both, or start if the prop has stopped
Fuel pump | Off after restart, back on if flow drops
Radio | Mayday, current frequency or 121.5
Transponder | 7700
No restart | Go to Forced landing
`),
L('forced','Forced landing, no power',`
Airspeed, flaps up | {fup}
Radio and transponder | Mayday 121.5, 7700
Seats and belts | Secure
Mixture | Idle cut-off
Fuel shutoff valve | Off, pulled out
Magnetos | Off
Flaps | As needed, full when field is made
Airspeed, flaps down | {fdn}
Standby battery and master | Off once landing is assured
Doors | Unlatched
Touchdown | Slightly tail low
Brakes | Heavy
`),
L('firestart','Fire during start',`
! Magnetos | Keep cranking
# If it starts
Throttle | 1800 RPM for a few minutes
Engine | Shut down and inspect
# If it does not start
Throttle | Full
Mixture | Idle cut-off
Magnetos | Keep cranking
Fuel shutoff valve | Off, pulled out
Fuel pump | Off
Magnetos, standby battery, master | Off
Everyone | Out, clear of the airplane
`),
L('fireflt','Engine fire in flight',`
! Mixture | Idle cut-off
! Fuel shutoff valve | Off, pulled out
! Fuel pump | Off
! Master | Off
Cabin heat and air | Off, except overhead vents
Airspeed | {vfire}, faster if the fire persists
Engine | Do not restart
Next | Forced landing, no power
`),
L('fireelec','Electrical fire or smoke',`
! Standby battery | Off
! Master | Off
Cabin vents, heat and air | Closed until fire is out
Extinguisher | Use if needed
Avionics, bus 1 and bus 2 | Off
All other switches except magnetos | Off
Cabin | Ventilate once fire is out
Land | As soon as possible
`),
L('elec','LOW VOLTS',`
Alternator master | Off
ALT FIELD breaker | Check in
Alternator master | On
LOW VOLTS | Off
# If it returns
Alternator master | Off
Electrical load | Reduce
Land | As soon as practical
`),
L('g1000','Display failure',`
DISPLAY BACKUP button | Push
Attitude or heading red X | Use standby attitude and compass
ADC/AHRS breaker | Check in, reset once
Airspeed or altitude red X | Use standby instruments
Land | As soon as practical
`),
L('spin','Spin recovery',`
! Throttle | Idle
! Ailerons | Neutral
! Rudder | Full opposite the spin
! Elevator | Briskly forward to break the stall
Hold | Until rotation stops
Rudder | Neutral
Elevator | Smoothly out of the dive
`)]};

/* ---------- General VFR operations ---------- */
const SOPS=[
L('gonogo','Go or no-go',`
# You
Illness, medication, stress, alcohol, fatigue, emotion | All clear
Alcohol | At least 8 hours, under 0.04
Medical or BasicMed, and photo ID | Current, with you
Flight review | Within 24 calendar months
Passengers | 3 takeoffs and landings in 90 days
Rental checkout | Current for this airplane
# Airplane
Annual, 100-hour if required, transponder, ELT | In date
Inoperative equipment | Legal and safe without it, 91.213
Weight and balance | In limits, takeoff and landing
Takeoff and landing distance | Runway is long enough with margin
Fuel | {fueltot}, plan the reserve below
# Weather and route
Briefing, NOTAMs and TFRs | Received
Ceiling, visibility and wind | Inside your personal minimums
Density altitude | Computed
Fuel reserve | 30 minutes by day, 45 at night, legal minimum
Alternate plan | Chosen before you leave
# Pressure
Someone waiting, a schedule, money spent | Not driving the decision
`),
L('pax','Passenger briefing',`
Belts and harnesses | How to fasten and release
Doors and exits | How to open, where to go
Fire extinguisher | Where it is, how it works
Seat | Locked, do not slide
Controls | Hands and feet clear
Quiet time | Taxi, takeoff, landing
Traffic | Point it out to me
Feeling unwell | Say so early
Emergency | I fly, you brace, then leave by the door
`),
L('taxiops','Taxi and runway safety',`
Airport diagram | Out, hot spots noted
Taxi route | Written down or announced
Read back | Runway holds, with your call sign
Before every runway | Stop, look both ways
Never cross a hold line | Without clearance, or a clear look and a call
Heads-down tasks | Only when stopped
Lights | On when crossing or entering a runway
`),
L('tobrief','Takeoff briefing',`
Runway, wind and length | Stated
Takeoff type and flaps | Stated
Rotate and climb speeds | {vr}, then {vy}
Abort point | No flying speed by half the ground run, stop
Failure on the runway | Throttle idle, brakes, stop
Failure after liftoff | Nose down, {glide}, land ahead
Turnback | Not below the altitude you have set for yourself
Departure direction and altitude | Stated
`),
L('depnt','Departing the pattern: no tower',`
CTAF | Listen, then announce taxi and departure
Final and base | Look, both directions
Climb | {vy} on runway heading
Crosswind turn, if staying | Past the runway end, within 300 ft of pattern altitude
Leaving | Straight out, or a 45° turn toward the pattern side
Wait to turn on course | Until above pattern altitude and clear
Announce | Direction and altitude
CTAF | Monitor until 10 miles out
`),
L('deptwr','Departing: towered airport',`
ATIS | Received, letter noted
Clearance or ground | Call sign, location, ATIS, direction
Taxi instructions | Read back, hold short included
Tower | "Ready for departure", runway number
Takeoff clearance | Read back
Turn on course | As cleared
Frequency change | When told, or leaving the airspace
`),
L('climbout','Climb and level-off',`
Clearing turns or S-turns | Check under the nose
Cloud clearance, Class E below 10,000 ft | 3 miles, 500 below, 1,000 above, 2,000 beside
Cruise altitude above 3,000 AGL | East odd +500, west even +500, magnetic course
Level off | Pitch, power, trim, lean
First checkpoint | Time, heading and fuel noted
`),
L('xc','Cross-country',`
# Before you go
Route | Drawn, terrain and airspace checked
Checkpoints, headings and times | In the nav log
Fuel | Burn, stops and reserve worked out
Destination and alternates | Runways, frequencies, pattern altitude, fuel
Flight plan | Filed
Someone on the ground | Knows your route and time
# Departure
Flight plan | Opened, time noted
Flight following | Requested
# En route, each checkpoint
Time and groundspeed | Compared to plan
Fuel remaining | Compared to plan
Heading indicator | Reset to compass
Engine and carb ice | Checked
Weather ahead | Updated
Landing spot | Always have one picked
# Arrival
Weather, runway and pattern | Known by 10 miles
Flight plan | Closed
`),
L('ff','Flight following',`
Frequency | Approach or Center for your area
First call | Facility, call sign, "VFR request"
When answered | Position, altitude, type, destination, request
Squawk | Set and read back
You still | See and avoid, stay VFR, navigate
Altitude change | Tell them
Airspace | Class B needs "cleared", C and D need two-way radio
Ending | "Cancel flight following", squawk 1200
`),
L('entrynt','Pattern entry: no tower',`
Weather and wind | Received, runway chosen
Pattern altitude and direction | Checked, 1,000 AGL left turns unless published
10 miles out | Listen, then announce position and intentions
Speed | Slowed before the pattern
Lights | On
Before-landing checklist | Done before entry
# From the pattern side
Entry | 45° to midfield downwind, level at pattern altitude
# From the other side
Preferred | Cross midfield 500 ft above pattern altitude or higher
Then | Fly clear, descend outside, join on the 45
Other option | Cross midfield at pattern altitude, turn downwind, give way
# In the pattern
Announce | Downwind, base, final, clear
Traffic in the pattern | Has priority, fit in behind
`),
L('entrytwr','Arrival: towered airport',`
ATIS | Received before the call
Class C or approach control | Called early
Tower, about 10 miles | Call sign, position, altitude, ATIS, landing
Entry instructions | Read back
Not understood | "Say again"
Landing clearance | Heard and read back
Land and hold short | Accept only if you can do it
Clear of the runway | Past the hold line, then ground
`),
L('approach','Stabilized approach',`
Abeam the touchdown point | Power back, first flaps below {vfe}
Base | On speed, check for overshoot
Base to final | Coordinated, no steep bank, never tighten with rudder
Overshot final | Go around
Final | {appdn}, aim point steady
By 300 ft above the runway | On speed, on path, lined up
Not stable | Go around
Touchdown zone missed | Go around
`),
L('xwind','Crosswind',`
Crosswind component | Computed, inside your limit
Taxi | Climb into, dive away
Takeoff | Full aileron into wind, reduce as speed builds
After liftoff | Crab, level the wings
Final | Crab or wing-low slip, decided early
Flare | Upwind wing low, nose straight with rudder
Rollout | Increase aileron into wind
Running out of rudder | Go around, use another runway
`),
L('night','Night flight',`
# Before
Passenger currency | 3 full-stop landings, 1 hour after sunset to 1 hour before sunrise, 90 days
Fuel reserve | 45 minutes
Position, beacon, landing and panel lights | All working
Flashlights | Two, white and red, fresh batteries
Night vision | 30 minutes to adapt
Moon, clouds, dark terrain | Considered
Runway lights and radio control | Known for every airport
# Flying
Panel lights | Dim
Takeoff | Positive climb on instruments, no early turn
Altitude | Higher than by day
Route | Lit roads and airports
Horizon lost, lights vanish | Trust instruments, turn back
# Landing
Radio-controlled lights | 7 clicks in 5 seconds high, 5 medium, 3 low
Glidepath | Use VASI or PAPI, beware the black hole
Approach | Same speeds and pattern as by day
Runway or height in doubt | Go around
`),
L('mtn','Mountains and high density altitude',`
Winds aloft at your altitude | Under 25 knots, FAA advice for newer mountain pilots
Ceiling | 2,000 ft above every ridge on the route
Visibility | 10 miles or better
Weight | Light, fuel for the leg plus reserve
Density altitude takeoff and climb | Computed, with margin
Mixture | Leaned for power before takeoff
Ridge crossing | At least 1,000 ft above, at 45° so you can turn away
Valleys | Fly one side, keep room to turn around
Downdraft | {vy}, turn to lower ground
Afternoon | Expect more turbulence and storms
`),
L('manu','Maneuvers and practice',`
Altitude | Recover above 1,500 AGL
Area | Clear of towns, airways and traffic
Clearing turns | 90° each way, or 180°
Loose items | Secure
Landing spot | Picked
Entry speed | At or below {va}
Frequency | Practice area or CTAF
Between maneuvers | Clear again, check engine
`),
L('divert','Diversion',`
Decide early | Weather, fuel, engine, passenger or doubt
Turn | Toward the alternate now, refine later
Time | Noted
Heading and distance | From chart or GPS
Fuel to get there | Enough, with reserve
Terrain and airspace | Checked
Airport | Runway, frequency, pattern altitude
ATC or Flight Service | Told, flight plan amended
`),
L('lost','Lost',`
! Climb | For view, radio and GPS
! Circle | Do not wander
Conserve | Lean, slow, note the fuel
Communicate | Last ATC frequency, or 121.5
Confess | "I am lost", fuel in hours
Comply | Squawk and fly headings given
Before fuel is low | Land under power
`),
L('imc','Flew into cloud',`
! Instruments | Wings level first
! Airspeed and altitude | Hold steady
! Breathe | Trust the instruments, not your body
Turn | Standard rate, 180° back to good weather
Terrain nearby | Climb
Still in cloud | Call ATC, "VFR in IMC, need help"
Transponder | 7700 if not already talking
Pitot heat and carb heat | On
`),
L('lostcom','Lost radio',`
Volume, squelch, frequency, plug | Checked
Other radio, handheld or phone | Tried
Transponder | 7600
Stay VFR | Land as soon as practical
No tower | Observe, join the pattern, give way
Tower | Stay above or outside, see the traffic flow, then join
Light gun, steady green | Cleared to land
Flashing green | Return for landing
Steady red | Give way, keep circling
Flashing red | Airport unsafe, do not land
Reply | Rock wings by day, flash lights by night
`),
L('post','After the flight',`
Flight plan | Closed
Airplane | Tied down, locked, fueled as agreed
Squawks | Written up
Hobbs, tach and fuel | Recorded
Logbook | Entered, landings counted
One thing to do better | Written down
`)];

/* ---------- Numbers: [key,label,value,unit,note] ---------- */
const S_FAA=['FAA documents',[
['AIM 4-3, airport operations','https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html'],
['AC 90-66C, non-towered airports','https://www.faa.gov/documentlibrary/media/advisory_circular/ac_90-66c.pdf'],
['Airplane Flying Handbook, traffic patterns','https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/09_afh_ch8.pdf'],
['Airplane Flying Handbook, night operations','https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/12_afh_ch11.pdf'],
['FAA mountain flying advice','https://www.faa.gov/sites/faa.gov/files/2022-01/Mountain%20Flying.pdf']]];
const M73='https://mach5aviation.com/s/C172M-POH-1973-N20268-and-N20070.pdf';
const MODELS={
c172m:{name:'Cessna 172M',lists:cessna({big:1,toflap:'Up',shortflap:'Up',full:'40°'}),
 warn:'Numbers are in mph, from a 1973 172M manual. This airplane is a 1974, so match them to its own manual and airspeed indicator. The FAA registry lists 180 hp where a stock 172M has 150. Ask Skyhawk whether the engine was changed.',
 rows:[
['vr','Lift nosewheel (Vr)','60','mph'],['vx','Best angle (Vx)','75','mph','Flaps up'],['vy','Best rate (Vy)','91','mph','Sea level. The 1973 manual says 90, later checklists 91'],
['glide','Best glide','80','mph','Flaps up, 2,300 lb'],['climb','Normal climb','80 to 90','mph'],['vsf','Short-field climb','68','mph','Flaps up, until clear of obstacles'],
['appup','Approach, flaps up','70 to 80','mph'],['appdn','Approach, flaps down','65 to 75','mph'],['short','Short-field approach','69','mph','Flaps 40°'],['ga','Go-around, flaps 20°','65','mph','Speed to begin raising the rest'],
['eft','Engine failure after takeoff','80','mph','From a flight-school checklist'],['fup','Forced landing, flaps up','70 to 80','mph'],['fdn','Forced landing, flaps down','65 to 75','mph'],['precaut','Precautionary landing and ditching','70','mph'],['vfire','Engine fire glide','120','mph'],
['va','Maneuvering (Va)','112','mph','At 2,300 lb, lower when light'],['vfe','Max flaps extended (Vfe)','100','mph'],['vno','Max structural cruise (Vno)','145','mph'],['vne','Never exceed (Vne)','182','mph'],
['vs1','Stall, flaps up','57','mph','Calibrated'],['vs0','Stall, flaps 40°','49','mph','Calibrated'],
['runup','Run-up power','1700','RPM'],['magdrop','Magneto drop','125','RPM'],['magdiff','Magneto difference','50','RPM'],
['oil','Engine oil','6 qt minimum, 8 for long flights',''],['fueltot','Usable fuel','38','gal','48 with long-range tanks'],['gw','Max gross weight','2,300','lb'],['xw','Crosswind, average technique','15','knots']],
 src:[['1973 Cessna 172M owner\'s manual',M73],['172M checklist, AeroDynamic Aviation','https://www.aerodynamicaviation.com/wp-content/uploads/2023/08/C172M-checklist-2023.pdf'],['172M checklist, Athens Air Club','https://www.athensairclub.gr/Manuals/CHECKLIST_C172M.pdf']]},
pa28:{name:'Piper PA-28-180 Cherokee',lists:piper,
 warn:'Numbers are in mph, from the Cherokee 180E handbook dated October 1969 and the FAA type certificate for this serial range. This airplane may be a D model, so match them to its own handbook. The magneto limits come from a 1973 handbook.',
 rows:[
['vr','Rotate (Vr)','50 to 60','mph','About 60 is best'],['vx','Best angle (Vx)','74','mph'],['vy','Best rate (Vy)','85','mph'],['glide','Best glide','82','mph'],['climb','En route climb','100','mph'],
['appup','Approach, flaps up','85','mph'],['appdn','Approach, full flaps','76','mph','85 less 3 per notch'],['short','Short-field approach','76','mph','From a flight-school checklist'],['ga','Go-around','85','mph','Best rate. The handbook gives no go-around speed'],
['eft','Engine failure after takeoff','82','mph','Best glide. The handbook says only "safe airspeed"'],
['va','Maneuvering (Va)','129','mph','Calibrated, lower when light'],['vfe','Max flaps extended (Vfe)','115','mph','Calibrated'],['vno','Max structural cruise (Vno)','140','mph','Calibrated'],['vne','Never exceed (Vne)','171','mph','Calibrated'],
['vs1','Stall, flaps up','67','mph'],['vs0','Stall, flaps 40°','57','mph'],
['runup','Run-up power','2000','RPM'],['magdrop','Magneto drop','175','RPM','1973 handbook'],['magdiff','Magneto difference','50','RPM','1973 handbook'],
['oil','Engine oil','8 qt capacity, 2 qt handbook minimum','','Ask Skyhawk for its dispatch minimum. One school uses 5'],['fueltot','Fuel','50 gal total','','Two 25 gal tanks. The 1973 handbook says 48 usable'],['gw','Max gross weight','2,400','lb']],
 src:[['Cherokee 180E owner\'s handbook, October 1969','https://mach5aviation.com/s/N5233L-PA-28-180-Cherokee-POH.pdf'],['FAA type certificate 2A13','https://corpora.tika.apache.org/base/docs/govdocs1/661/661034.pdf'],['1973 Cherokee 180 handbook, Pacific Union College','https://puc.edu/__data/assets/pdf_file/0020/220376/Cherokee-180-PA-28-180-POH.pdf'],['Cherokee 180 checklist, Pacific Union College','https://puc.edu/__data/assets/pdf_file/0006/219597/N15824-Checklist-1.7.pdf']]},
c172s:{name:'Cessna 172S G1000',lists:s172,
 warn:'Simulator profile for the AirfoilLabs C172 NG in X-Plane. Numbers follow the real 172S G1000 handbook. Do not use it for a real airplane.',
 rows:[
['vr','Lift nosewheel (Vr)','55','KIAS'],['vx','Best angle (Vx)','62','KIAS'],['vy','Best rate (Vy)','74','KIAS'],['glide','Best glide','68','KIAS'],['climb','En route climb','75 to 85','KIAS'],['vsf','Short-field climb','56','KIAS','Flaps 10°, at 50 ft'],
['appup','Approach, flaps up','65 to 75','KIAS'],['appdn','Approach, full flaps','60 to 70','KIAS'],['short','Short-field approach','61','KIAS'],['ga','Go-around, flaps 20°','60','KIAS'],
['fup','Forced landing, flaps up','70','KIAS'],['fdn','Forced landing, flaps down','65','KIAS'],['vfire','Engine fire glide','100','KIAS'],
['va','Maneuvering (Va)','105','KIAS','2,550 lb. 98 at 2,200, 90 at 1,900'],['vfe10','Max speed, flaps 10°','110','KIAS'],['vfe','Max speed, full flaps (Vfe)','85','KIAS'],['vno','Max structural cruise (Vno)','129','KIAS'],['vne','Never exceed (Vne)','163','KIAS'],
['runup','Run-up power','1800','RPM'],['magdrop','Magneto drop','150','RPM'],['magdiff','Magneto difference','50','RPM'],
['oil','Engine oil','5 to 8','qt'],['fueltot','Usable fuel','53','gal'],['gw','Max gross weight','2,550','lb'],['xw','Demonstrated crosswind','15','knots']],
 src:[['172S NAV III handbook, Civil Air Patrol copy','https://sanfernando35.cap.gov/media/documents/c172gfc700poh_F8505EA32059C.pdf'],['172S checklist, University of Dubuque','https://www.dbq.edu/media/Academics/Aviation/Forms/Cessna-172S---Normal-and-Emergency-Checklists.pdf']]},
c150:{name:'Cessna 150M',lists:cessna({toflap:'Up',shortflap:'Up',full:'40°'}),
 warn:'Generic profile from the Cessna 150M handbook, in knots. Older 150s use mph and differ in flaps, fuel and speeds. Add the real tail number and correct these before you fly one.',
 rows:[
['vr','Lift nosewheel (Vr)','50','KIAS'],['vx','Best angle (Vx)','56','KIAS'],['vy','Best rate (Vy)','68','KIAS','Sea level'],['glide','Best glide','60','KIAS'],['climb','Normal climb','65 to 75','KIAS'],['vsf','Short-field climb','60','KIAS','At 50 ft'],
['appup','Approach, flaps up','60 to 70','KIAS'],['appdn','Approach, flaps 40°','50 to 60','KIAS'],['short','Short-field approach','52','KIAS'],['ga','Go-around, flaps 20°','55','KIAS'],
['eft','Engine failure after takeoff','60','KIAS'],['fup','Forced landing, flaps up','65','KIAS'],['fdn','Forced landing, flaps down','55','KIAS'],['precaut','Precautionary landing and ditching','55','KIAS'],['vfire','Engine fire glide','85','KIAS'],
['va','Maneuvering (Va)','97','KIAS','1,600 lb. 93 at 1,450, 88 at 1,300'],['vfe','Max flaps extended (Vfe)','85','KIAS'],['vno','Max structural cruise (Vno)','107','KIAS'],['vne','Never exceed (Vne)','141','KIAS'],
['runup','Run-up power','1700','RPM'],['magdrop','Magneto drop','150','RPM'],['magdiff','Magneto difference','75','RPM'],
['oil','Engine oil','4 qt minimum, 6 for long flights',''],['fueltot','Usable fuel','22.5','gal','Standard tanks'],['gw','Max gross weight','1,600','lb']],
 src:[['Cessna 150M handbook','https://res.cloudinary.com/absoluttweb/image/upload/bak/CESSNA_150_POH_bxx539.pdf'],['150M emergency checklist, AeroDynamic Aviation','https://www.aerodynamicaviation.com/wp-content/uploads/2023/05/C150-preflight-emergency-checklist-2023.pdf']]},
c152:{name:'Cessna 152',lists:cessna({toflap:'Up to 10°',shortflap:'10°',full:'30°'}),
 warn:'Generic profile, mostly from a flight-school checklist checked against excerpts of the 1979 handbook. Add the real tail number and correct these before you fly one.',
 rows:[
['vr','Lift nosewheel (Vr)','50','KIAS'],['vx','Best angle (Vx)','55','KIAS'],['vy','Best rate (Vy)','67','KIAS','Sea level'],['glide','Best glide','60','KIAS'],['climb','Normal climb','65 to 75','KIAS'],['vsf','Short-field climb','54','KIAS','Flaps 10°'],
['appup','Approach, flaps up','60 to 70','KIAS'],['appdn','Approach, flaps 30°','55 to 65','KIAS'],['short','Short-field approach','54','KIAS'],['ga','Go-around, flaps 20°','','','Copy this from the handbook'],
['eft','Engine failure after takeoff','60','KIAS'],['fup','Forced landing, flaps up','65','KIAS'],['fdn','Forced landing, flaps down','60','KIAS'],['precaut','Precautionary landing and ditching','55','KIAS'],['vfire','Engine fire glide','85','KIAS'],
['va','Maneuvering (Va)','104','KIAS','At max weight, 93 when light'],['vfe','Max flaps extended (Vfe)','85','KIAS'],['vno','Max structural cruise (Vno)','111','KIAS'],['vne','Never exceed (Vne)','149','KIAS'],
['vs1','Stall, flaps up','40','KIAS'],['vs0','Stall, flaps 30°','35','KIAS'],
['runup','Run-up power','1700','RPM'],['magdrop','Magneto drop','125','RPM'],['magdiff','Magneto difference','50','RPM'],
['oil','Engine oil','4 qt minimum, 6 for long flights',''],['fueltot','Usable fuel','24.5','gal','Standard tanks'],['gw','Max gross weight','1,670','lb','Not in the sources I read, confirm it']],
 src:[['1979 Cessna 152 handbook, index and excerpts','https://www.manualslib.com/manual/1502122/Cessna-152-1979.html'],['152 checklist, Pacific Union College','https://www.puc.edu/__data/assets/pdf_file/0004/9058/C152Checklist.pdf']]}};
const FLEET=[
{id:'n1417v',tail:'N1417V',model:'c172m',sub:'Skyhawk Aviation, KFQD',hue:0},
{id:'n2343r',tail:'N2343R',model:'pa28',sub:'Skyhawk Aviation, KFQD, 1969',hue:1},
{id:'sim172s',tail:'SIM 172S',model:'c172s',sub:'X-Plane 12, AirfoilLabs C172 NG',sim:1,hue:2},
{id:'c150',tail:'C150',model:'c150',sub:'Generic trainer',gen:1,hue:0},
{id:'c152',tail:'C152',model:'c152',sub:'Generic trainer',gen:1,hue:1}];
