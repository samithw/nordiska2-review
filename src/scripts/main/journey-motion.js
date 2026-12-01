/** Find progress along a downward-running SVG path at the scroll cursor. */
export function lengthAtY(path,y){
 const length=path.getTotalLength();
 if(y<=path.getPointAtLength(0).y)return 0;
 if(y>=path.getPointAtLength(length).y)return length;
 let low=0,high=length;
 for(let i=0;i<20;i++){const middle=(low+high)/2;if(path.getPointAtLength(middle).y<y)low=middle;else high=middle;}
 return (low+high)/2;
}
