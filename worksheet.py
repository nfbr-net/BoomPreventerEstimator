"""Run python worksheet.py with reportlab installed. All dimensions are PDF points."""
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor
W,H=A4
c=Canvas("worksheet.pdf",pagesize=A4,invariant=1)
c.setTitle("Boom Preventer Estimator | Onboard worksheet")
navy,teal,muted,rule,light="#102d42","#006e67","#435d70","#9db6c1","#e9f6f3"
def text(x,y,s,size=11,b=False,col=navy):
    font="Helvetica-Bold" if b else "Helvetica"
    assert x+c.stringWidth(s,font,size)<W-30,s
    c.setFillColor(HexColor(col)); c.setFont(font,size); c.drawString(x,H-y,s)
def line(x,y,x2,y2,col=rule,w=.8):
    c.setStrokeColor(HexColor(col)); c.setLineWidth(w); c.line(x,H-y,x2,H-y2)
def start(n,title):
    global y
    text(40,45,"NFBR    /    BOOM PREVENTER ESTIMATOR",10,True,teal)
    text(504,45,f"0{n}  /  04",11,True,teal)
    text(40,78,title,23,True)
    text(40,105,"Boat _________________________    Date _____________    Circle units     m    /    ft + in",11)
    line(40,116,555,116,teal,1.5)
    y=122
def section(s):
    global y
    y+=6
    c.setFillColor(HexColor(light));c.rect(40,H-y-24,515,24,fill=1,stroke=0)
    text(48,y+16,s,12,True,teal);y+=28
def note(s):
    global y
    for t in simpleSplit(s,"Helvetica",10.5,510):
        y+=13;text(41,y,t,10.5,False,muted)
    y+=3
def row(a,b=None,h=29):
    global y
    y+=h
    for x,s,r in ([(40,a,555)] if not b else [(40,a,283),(302,b,555)]):
        text(x,y-4,s,10.5,True)
        pos=x+c.stringWidth(s,"Helvetica-Bold",10.5)+7
        assert pos<r-52,s
        line(pos,y,r,y)
def table(head,labels,h=31,width=185):
    global y
    step=(515-width)/len(head)
    for i,s in enumerate(head):text(45+width+i*step,y+16,s,10,True,teal)
    y+=18
    for s in labels:
        y+=h;text(41,y-5,s,10.5)
        for i in range(len(head)):
            x=40+width+i*step;line(x+5,y,x+step-5,y)
def end():
    print(y);assert y<=765
    line(40,777,555,777)
    text(40,795,"nfbr.net/boom-preventer/",10,True,teal)
    text(200,795,"For comparison only. Never use this to set safe loads or wind limits.",10,False,muted)
    c.showPage()
start(1,"Start at the boom")
note("Secure the boom and unload the lines. Keep the boom in one position for pages 1-3. Stay clear of moving gear. Never force a gybe or climb to take a reading. Leave unsafe or unknown readings blank.")
note("Circle choices. Write M beside a reading you measured, P for a published value or E for an estimate. In the app, tap Mark measured only for M readings.")
section("1    Run one tape along the bottom of the boom")
note("Start directly below the centre of the gooseneck pin, where the boom pivots. Read the tape under each attachment. Ignore the length of straps and brackets. Your points may be in a different order.")
y+=33
line(60,y-20,60,y+18,navy,7); line(74,y,535,y,navy,6)
for x,s in [(74,"Pin / zero"),(226,"Preventer"),(338,"Mainsheet"),(435,"Clew"),(535,"Tip")]:
    line(x,y-7,x,y+8,teal,3);text(x-18,y+22,s,10,True,teal)
y+=28
row("Pin to tip","Pin to full sail clew")
row("Pin to mainsheet","Pin to preventer")
note("The clew is the lower back corner of the sail. Facing forward, the boom is on     PORT    /    STARBOARD.")
section("2    Measure the straight gap across the mainsheet")
note("Circle the lower end     traveller car pivot   /   fixed block   /   port or starboard twin block   /   bridle join. Use the swivel pin centre, or the middle of the rope runs for a fixed block. Use records for a loaded bridle.")
row("Boom underside at mainsheet to lower end")
note("Skip all turns around blocks. If blocked or two positions fit, use the level sideways distance from the boom tip to the boat centreline. On a cat this line runs halfway between the hulls.")
row("Tip to centreline","Lower end aft of mast front")
section("3    Check the lower end and the stops")
note("Carry the height of the boom underside at the mainsheet across with a level. Measure down to the lower end. For a traveller you can use both track readings instead.")
row("Vertical gap to lower end","Lower end off centre + side")
row("Boom height to track top","Track top to pivot")
note("Measure where the pivot stops, excluding spare track. Circle car position     port stop   /   starboard stop   /   other. For other, measure from the port stop to the pivot.")
row("Pivot travel stop to stop","Car from port stop")
row("Centre to port stop","Centre to starboard stop")
end()
start(2,"Follow the preventer")
note("Use one column for each route you want to check. Leave the others blank. Write the side and the fitting name, such as centre cleat, forward cleat or chainplate. Copy this page for more routes.")
section("4    Find the first place the line turns or ends on deck")
note("For all three readings, end the tape at the same point where the rope pulls on the fitting. Measure straight across the gap. Leave out any run back to the winch. If the cabin blocks a reading, use section 5.")
note("Start at the boom underside where the preventer attaches. For the vertical drop, carry this height across with a level and measure straight down. For the pin reading, start at the centre of the gooseneck pin.")
table(["Main route","Compare A","Compare B"],["Fitting and side","Ends here or turns to winch?","Boom to fitting","Gooseneck pin to fitting","Vertical drop to fitting"],27)
section("5    If the tape is blocked, measure along and across the boat")
note("Use the front face of the mast as your starting line. Measure level distances in the two directions below. The deck at the front of the mast is zero height. Use a level to compare each local deck with zero.")
table(["Main route","Compare A","Compare B"],["Aft (+) or forward (-) of mast front","Off centreline and side","Local deck above (+) or below (-) zero","Fitting height above local deck"],26,204)
section("6    Only if the line runs back to a winch")
note("Use the same starting lines. Record the point where the rope meets the winch. Record any extra turns separately. If routes use different winches, make another copy.")
row("Aft (+) or forward (-)","Off centreline and side")
row("Local deck relative to zero","Rope above local deck")
row("Route and extra turns")
end()
start(3,"Check the boat and deck heights")
note("Circle the hull type     CATAMARAN    /    MONOHULL. Use the same zero height as on page 2.")
section("7    Measure from the front face of the mast")
row("Overall length","Overall beam")
row("Mast front to stern","Mast front back to pin")
row("Pin height above zero","Tip rise (+) or fall (-) from pin")
row("Deck under tip vs zero","Tip above that deck")
row("Track or block base vs zero","Pivot above that base")
note("If the tip is over water, record only the rise or fall from the pin to the boom underside.")
section("8    Optional alternative to deck offsets on page 2")
note("Use three marks on the centreline. A is the mast front at deck level. B is the gooseneck pin centre. C is the genoa tack pin or a known mark forward of A. Measure straight between the marks.")
row("A to B","A to C")
row("B to C","C height relative to A")
note("For a blocked path, use two tapes and the fitting height above or below A. Or measure all three to a mark directly above the fitting and record the lift.")
table(["Main route","Compare A","Compare B"],["Fitting or target name","A to target","B to target","C to target","Fitting height relative to A","Lift from fitting to target, if any"],24)
section("9    Optional shroud check from the rig plan")
note("Use the wire beside the boom. Record its base on page 2. Never swing the boom against it.")
row("Top aft (+) or forward (-)","Top off centreline")
row("Top height relative to A","Known tip travel limit")
end()
start(4,"Finish from the boat records")
note("Use the sail plan, labels and invoices. Keep estimates separate from your tape readings. Circle area units     m²   /   ft²     and load units     kg   /   lb. Use knots for all wind speeds.")
section("10    Record the mainsail and any reefs")
note("Use the mainsail alone. Measure to each reefed clew from the same pin as on page 1. Measure up the front edge from the original bottom corner to each reef eye. If known, enter the remaining sail area.")
table(["Full main","Reef 1","Reef 2","Reef 3"],["Pin to clew","Height to reef eye","Remaining area","Wind to compare (kn)"],25,154)
row("Sail material","Boom material")
note("Boom build     racing   /   cruising   /   offshore.    Lazybag fitted?    yes   /   no.    Vang pulling down?    yes   /   no.")
section("11    Check the rope and any snubber")
note("Use the core and braid listed by the maker. Measure diameter in mm or inches. The calculator counts the straight spans. Only add extra rope under load. Exclude the loose tail and count any nylon insert once.")
row("Core and braid","Diameter and units")
row("Extra loaded rope","Snubber type and length")
row("Snubber size and wraps","Maker and model")
section("12    Copy known working limits for the load direction")
note("Use documented working limits only. Leave unknown limits blank here. A breaking strength is a different figure. Check the deck and backing separately from the hardware.")
row("Rope","Block or other gear")
row("Boom attachment","Deck fitting and route")
section("13    Choose a case to compare later")
note("Circle one     accidental gybe   /   slatting in swell. Use existing observations only.")
row("Apparent wind (kn)","Boat speed before / after (kn)")
row("Roll period, seconds","Peak deck height difference")
end()
c.save()

