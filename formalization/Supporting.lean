import Std

abbrev Signs := Int × Int × Int × Int

def dot (u v : Signs) : Int :=
  u.1*v.1 + u.2.1*v.2.1 + u.2.2.1*v.2.2.1 + u.2.2.2*v.2.2.2

def oneTeam : Signs := (1,1,1,1)
def a : Signs := (1,1,-1,-1)
def b : Signs := (1,-1,1,-1)
def c : Signs := (1,-1,-1,1)

theorem teamHadamardBasis :
    dot oneTeam a = 0 ∧ dot oneTeam b = 0 ∧ dot oneTeam c = 0 ∧
    dot a b = 0 ∧ dot a c = 0 ∧ dot b c = 0 ∧
    dot a a = 4 ∧ dot b b = 4 ∧ dot c c = 4 := by
  decide

theorem threeDividesSquareOnlyIfItDividesBase (x : Nat)
    (h : (x*x) % 3 = 0) : x % 3 = 0 := by
  rw [Nat.mul_mod] at h
  have bound := Nat.mod_lt x (by decide : 0 < 3)
  have cases : x % 3 = 0 ∨ x % 3 = 1 ∨ x % 3 = 2 := by omega
  rcases cases with hx | hx | hx
  · exact hx
  · simp [hx] at h
  · simp [hx] at h

#print axioms teamHadamardBasis
#print axioms threeDividesSquareOnlyIfItDividesBase
