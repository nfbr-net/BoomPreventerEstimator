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
    text(40,45,"NFBR    /    BOOM PREVENTER ESTIMATOR   /   CATAMARAN",10,True,teal)
    text(504,45,f"0{n}  /  08",11,True,teal)
    text(40,78,title,23,True)
    text(40,105,"Boat _________________________    Date _____________    Circle units     m    /    ft + in",11)
    line(40,116,555,116,teal,1.5)
    text(40,131,"1   Start at the circle.      2   Read at the square.      Diagrams are examples. Never scale them.",10,True,teal)
    y=137
def section(s):
    global y
    y+=6
    c.setFillColor(HexColor(light));c.rect(40,H-y-24,515,24,fill=1,stroke=0)
    if "      " in s:
        s=s.split("      ")[0]
        text(400,y+16,"Route A",10,True,teal)
        text(480,y+16,"Route B",10,True,teal)
    text(48,y+16,s,12,True,teal);y+=28
def note(s):
    global y
    for t in simpleSplit(s,"Helvetica",10.5,510):
        y+=13;text(41,y,t,10.5,False,muted)
    y+=3
def row(a,b=None,h=26):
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

# The HTML and print edition share the same endpoint diagrams.
import json
from pathlib import Path
source=Path(__file__).with_name("index.html").read_text(encoding="utf-8")
art,_=json.JSONDecoder().raw_decode(source.split("const tapeArt = ",1)[1])
berry="#a3265a"
def drawing(k,top):
    scene,a,b,d,e,origin,finish=art["guides"][k]
    edges,guides,labels=art["scenes"][scene]
    assert all(isinstance(v,(float,int)) for v in (a,b,d,e))
    c.saveState()
    c.translate(48,H-top)
    c.scale(.59,.59)
    c.setLineJoin(1)
    for paths,dash in [(edges,False),(guides,True)]:
        c.setDash([4,3] if dash else [])
        c.setStrokeColor(HexColor(muted))
        c.setLineWidth(1.4 if dash else 2)
        for path in paths:
            for j in range(2,len(path),2):
                c.line(path[j-2],-path[j-1],path[j],-path[j+1])
    c.setDash([])
    c.setFillColor(HexColor(muted))
    c.setFont("Helvetica",10)
    for x,t,word in labels:c.drawString(x,-t,word)
    for ink,size in [("#ffffff",7),(berry,4)]:
        c.setStrokeColor(HexColor(ink));c.setLineWidth(size);c.line(a,-b,d,-e)
    c.setFillColor(HexColor(navy))
    c.circle(a,-b,9,fill=1,stroke=0)
    c.setFillColor(HexColor(berry))
    c.rect(d-9,-e-9,18,18,fill=1,stroke=0)
    c.setFillColor(HexColor("#ffffff"));c.setFont("Helvetica-Bold",12)
    c.drawCentredString(a,-b-4,"1");c.drawCentredString(d,-e-4,"2")
    c.restoreState()
    return origin,finish
def tape(k,title,a=None,b=None,count=1):
    global y
    origin,finish=drawing(k,y+3)
    text(187,y+16,title,11,True)
    for i,(s,col) in enumerate([(a or origin,navy),(b or finish,berry)]):
        assert c.stringWidth(s,"Helvetica",10)<193,s
        text(187,y+33+i*14,str(i+1),10,True,col)
        text(200,y+33+i*14,s,10,False,col)
    for i in range(count):
        step=159/count
        line(397+i*step,y+44,389+(i+1)*step,y+44,muted,1)
    y+=53
    line(40,y,555,y,"#d8e4e7",.6)
def end():
    print(y);assert y<751
    line(40,756,555,756,berry)
    text(40,771,"Preventer failure can cause serious injury or death.",11,True,berry)
    text(40,785,"For comparison only. Do not rely on this estimator for engineering, sizing, installation or operation.",10)
    text(40,799,"Actual loads may be higher. Have a qualified marine rigger check the system.     nfbr.net/boom-preventer/",10)
    c.showPage()
text(40,44,"NFBR    /    BOOM PREVENTER ESTIMATOR                                      ONBOARD    /    1 OF 1",10,True,teal)
text(40,79,"Boom and deck measurements",23,True)
text(40,106,"Boat _______________________    Date ____________    Units     metres    /    feet + inches")
line(40,117,555,117,teal,1.5)
y=125
note("Secure the boom and unload the lines. Skip anything you cannot reach safely.")
section("1    Boat size")
row("Length overall (bow to stern)","Beam (full width)")
section("2    Along the boom")
note("Start directly below the centre of the gooseneck pin. The clew is the back corner of the sail.")
row("Reef 3 clew","Preventer loop")
row("Reef 2 clew","Reef 1 clew")
row("Mainsheet attachment","Full sail clew")
row("Boom tip")
section("3    On deck")
note("The mast line runs across the boat through the forward face of the mast. Measure straight forward or aft from that line. The preventer block is at the shroud foot. The midships cleat is on the outer hull edge.")
row("Forestay pin forward of mast line","Pin aft of bow (default 5% LOA)")
row("Gooseneck pin aft of mast line","Midships cleat aft of mast line")
row("Shroud foot aft of mast line","Shroud foot inboard from hull edge")
section("4    Heights and traveller")
note("For the first row, start at the deck at the mast front. Measure vertically. Measure traveller width straight across between the car pivot positions at the stops.")
row("Height to gooseneck pin","Drop to lower deck")
row("Preventer loop above lower deck","Car pivot above lower deck")
row("Traveller width between stops")
section("Check the layout")
note("Circle one     Curved, follows boom    /    Straight, aligned at centre    /    Straight, aligned halfway to stop")
note("The sketch puts the mainsheet attachment over the outer hull edge and the car at the stop on that side.")
row("Straight track aft of mast line (if known)")
end()
c.save()

c=Canvas("survey.pdf",pagesize=A4,invariant=1)
c.setTitle("Boom Preventer Estimator | Full survey")
start(1,"Boat, boom and mainsheet")
row("Length overall (bow to stern)","Beam (full width)",22)
note("Secure the boom, unload lines and keep clear of moving gear. Never provoke a gybe or climb the rig. Leave unsafe readings blank. Mark measured M, published P or estimated E.")
section("Along the boom    /    Keep the zero end in one place")
note("Start directly below the gooseneck pin where the boom pivots at the mast. Measure along the underside to each fitting and the tip. Ignore how far straps or brackets hang down.")
for key,name in [("attach","Preventer loop"),("block","Mainsheet attachment"),("foot","Full sail clew"),("L","Boom tip")]:tape(key,name)
section("Boom position    /    Choose one method")
note("Measure straight to the car pivot, lower block centre or recorded bridle join under load. If blocked, measure sideways and level from the tip to the centreline.")
tape("span","Mainsheet span")
tape("offset","Alternative tip distance")
row("Boom side facing forward","Lower end used",21)
section("Slatting only    /    If using a height difference, record the spacing")
tape("rollSpan","Spacing when level")
end()
start(2,"Follow the preventer")
note("Use one column per route. Write the fitting and side below. Circle whether the rope ends here or turns back to a winch. Copy this sheet for more routes. Use the place where the rope bears on the fitting for every reading.")
row("A · ends here / to winch","B · ends here / to winch")
section("Direct readings                                            Route A          Route B")
note("Leave out the return to the winch. For the drop, transfer the boom height across with a level first. Only the solid highlighted part is measured. If obstructed, use the offsets below or the optional survey on page 5.")
for k,t in [("legSpan","Straight preventer span"),("pinSpan","Gooseneck pin to fitting"),("drop","Vertical drop at fitting")]:tape(k,t,count=2)
section("Alternative deck offsets                              Route A          Route B")
note("Mast front means the face nearest the bow. Measure level along and across the boat. Aft is positive. Forward is negative. Note the side. Use the deck at the mast front as zero height. Carry it across with a level. Above zero is positive, below is negative.")
for k,t in [("x","Fore or aft of mast line"),("y","Sideways from centreline"),("deck","Local deck above or below zero"),("zF","Fitting above local deck")]:tape(k,t,count=2)
end()
start(3,"Traveller and lower supports")
note("Circle the mount     cockpit   /   roof   /   bridgedeck   /   aft deck   /   arch   /   other. With twin sheets, a fixed block or a bridle use page 6 instead of the traveller readings.")
section("Traveller    /    Use the centre where the lower block swivels")
note("Measure between the pivot positions at the stops. Ignore unused track. For uneven stops record both reaches instead. Circle car position     port stop   /   centre   /   starboard stop   /   other.")
for k,t in [("tx","Distance aft from mast line"),("trackWidth","Traveller width between stops"),("port","Port reach"),("star","Starboard reach"),("custom","Other car position")]:tape(k,t)
section("Height    /    Use a level to transfer the boom underside height")
note("Use the pivot gap alone, or both readings starting at the track top. Take the boom height at the mainsheet strap. The diagonal span on page 1 is a separate reading.")
for k,t in [("pivotGap","Pivot to boom"),("trackGap","Track top to boom"),("pivotRise","Track top to pivot")]:tape(k,t)
end()
start(4,"Mast, hull and boom height")
note("Use the deck at the mast front as zero. Keep fore-and-aft readings horizontal. Use records for inaccessible points. The gooseneck reading includes the mast and bracket.")
for k,t in [("setback","Gooseneck pin aft of mast line"),("z","Gooseneck pin height"),("stern","Stern aft of mast line")]:tape(k,t)
section("Boom tip    /    Choose the change in height or both deck readings")
note("Use a level to compare heights. For the change in height start level with the boom underside at the gooseneck. Enter a rise as positive and a fall as negative. Use this method if the tip is over water.")
tape("tipDiff","Change in height")
tape("deck","Deck under tip vs zero",b="Deck below tip")
tape("tip","Height above local deck")
note("Other supports and winch returns are on page 6. Skip page 5 if the deck readings are complete.")
end()
start(5,"Optional survey from three marks")
note("All marks lie on the centreline. Use the genoa tack pin or another forward mark for C. Use straight tapes. Never wrap around the mast or cabin.")
section("Set the reference marks once    /    Use page 4 for gooseneck setback")
tape("baseline","A to C")
tape("ab","A to B or use height on page 4")
tape("bc","B to C")
tape("cz","C height if B to C is blocked")
section("One column per route on page 2                  Route A          Route B")
note("If blocked, use two tapes and the fitting height vs A. Or end all three tapes at a mark directly above the fitting and record the lift. If still blocked use page 2.")
for k,t in [("m","A to target"),("b","B to target"),("f","C to target"),("level","Fitting relative to A"),("lift","Lift to raised mark")]:tape(k,t,count=2)
end()

start(6,"Other supports and winch returns")
note("Use one column per block, recorded bridle join or winch entry. For a traveller measured from its base use the last two readings.")
row("A · name and side","B · name and side")
section("Block, bridle join or winch                              A                    B")
note("Positive aft from mast line. Use the deck at the mast front as zero for twins or local base for other supports.")
for k,t in [("x","Fore or aft"),("y","Across and side"),("level","Twin block height vs zero"),("deck","Local surface vs zero"),("zF","Contact point above surface")]:tape(k,t,count=2)
section("Optional shroud check    /    Use the rig plan only")
note("Use the top of the wire beside the boom and page 2 for its base. Never swing the boom against it.")
for k,t in [("stayX","Upper end fore or aft"),("stayY","Upper end off centre"),("stayZ","Upper end above zero")]:tape(k,t)
row("Known sideways tip limit from centreline")
end()
start(7,"Sail, weather and rope")
note("Mainsail only     m²   /   ft². Measure each clew reefed. Start heights at the full sail's lower front corner.")
section("Reefs    /    Enter the remaining area if known, or use the reef eye height")
for n in range(3):text(400+53*n,y+12,f"Reef {n+1}",10,True,teal)
y+=14
tape("reefX","Along boom to reefed clew",count=3)
tape("reefH","Up the front edge of the sail",count=3)
table(["Full main","Reef 1","Reef 2","Reef 3"],["Remaining sail area","Wind to compare (kn)"],29,151)
row("Sail material","Boom material")
note("Boom     racing   /   cruising   /   offshore.    Lazybag?   yes   /   no.    Vang pulling down?   yes   /   no.")
section("Case to compare    /    Use existing observations only")
note("Circle one     accidental gybe   /   slatting in swell. Use knots. For roll use the two marks on page 1.")
row("AWS before wave (kn)","Boat speed before / at catch")
row("Roll period in seconds","Peak deck height difference")
section("Preventer and snubber    /    Diameter in mm or inches")
row("Core and braid","Diameter")
note("Exclude loose tails and spans already counted. Count a nylon insert once.")
tape("extra","Extra rope under tension")
tape("snubLen","Nylon insert or device length")
row("Snubber type and size","Full wraps")
end()
start(8,"Rope condition and ratings")
note("Circle     kg   /   lb. Leave unknowns blank here. Enter 0 for unknown in the estimator.")
section("Identify the rope and the load path")
row("Product and size","Approx. age / time in sun")
section("Circle one answer for each end")
note("Boom end     Bowline   /   Spliced eye   /   Figure-eight loop   /   Round turn and two half hitches   /   Other")
note("Deck end      Bowline   /   Spliced eye   /   Figure-eight loop   /   Round turn and two half hitches   /   Other")
note("If the rope returns to the winch or ends in a cleat hitch, write that here. A tied eye is a knot.")
row("Other connection or winch")
note("Any additional loaded knots or joins?     None   /   Yes   /   Unsure")
row("Extra knot or join, if present")
section("Condition and sun exposure")
note("Circle one     New and unused   /   Used or unknown history   /   Damaged or shock-loaded")
note("Has this polyester double braid spent about 2-4 years in sunlight?     Yes   /   No   /   Unsure")
row("Notes on exposure, wear or chafe")
note("Sun exposure gives a rough example only. Age alone cannot establish strength. Stop using damaged or shock-loaded rope and seek qualified advice.")
section("Optional records    /    Leave blank without a matching test")
row("Tested assembly break load","Test source")
note("A test must cover the same rope, ends and condition. Never deduct splice loss twice. A break estimate gives no working limit.")
section("Working limits    /    Check the actual installed direction")
row("Rope","Boom attachment")
row("Inline hardware","Snubber")
row("Turning block","Winch pull")
row("Deck fitting A","Deck fitting B")
note("The 25% warning uses original rope breaking strength. Lower loads may still be unsafe. Check working limits separately, including the combined pull at the turning block.")
end()
c.save()
