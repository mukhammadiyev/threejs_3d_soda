import { useGLTF, useAnimations } from '@react-three/drei'
import { useRef, useEffect } from 'react'

export default function Model(props) {
  const group = useRef()
  const { scene, animations } = useGLTF('/models/soda.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    if (animations.length > 0) {
      actions[animations[0].name]?.play()
    }
  }, [actions, animations])

  return <primitive ref={group} object={scene} {...props} />
}
