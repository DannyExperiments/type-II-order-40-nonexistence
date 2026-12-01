from math import cos, sin, pi
from itertools import product
title='Restrict to team-sum-zero modes'
subtitle='Q4363'
formula='Four coordinates, three sign modes'
alt='One team is a square of four coordinate sites. Each sign pattern has two positive and two negative entries. The three sign patterns are orthogonal, and each is perpendicular to the constant team vector.'
notes=['One team is a square of four coordinate sites.', 'Each sign pattern has two positive and two', 'negative entries. The three sign patterns are', 'orthogonal, and each is perpendicular to the', 'constant team vector.']
lines=[]
dots=[]
labels=[]
sites=[(-.58,-.45),(.58,-.45),(.58,.45),(-.58,.45)]
for i, signs in enumerate([(1,1,-1,-1),(1,-1,1,-1),(1,-1,-1,1)]):
    z=(i-1)*.7
    points=[(x,y,z) for x,y in sites]
    lines.append(("grid",points+[points[0]]))
    for v,s in zip(points,signs):
        dots.append(("focus" if s>0 else "open",v))
        labels.append(("+" if s>0 else "−",v,6,-15))
