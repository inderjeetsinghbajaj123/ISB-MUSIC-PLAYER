import React, { createContext, useEffect, useRef, useState } from 'react'
import { songsData } from '../content'
export const datacontext = createContext()

const getRandomNextIndex = (currentIndex) => {
    if (songsData.length < 2) return currentIndex
    const offset = 1 + Math.floor(Math.random() * (songsData.length - 1))
    return (currentIndex + offset) % songsData.length
}

const UserContext = ({ children }) => {
    let audioRef = useRef(new Audio())
    const [index, setindex] = useState(0)
    const [playingsong, setplayingsong] = useState(false)
    const [shuffle, setshuffle] = useState(false)
    const [repeatMode, setrepeatMode] = useState('all')

    useEffect(() => {
        audioRef.current.src = songsData[index].song
        audioRef.current.load()
        if (playingsong) {
            playsong()
        }
    }, [index])

    useEffect(() => {
        const audio = audioRef.current
        const handleEnded = () => {
            if (repeatMode === 'one') {
                audio.currentTime = 0
                audio.play().catch((error) => {
                    console.error('Failed to replay the current track.', error)
                    setplayingsong(false)
                })
                return
            }

            if (repeatMode === 'off' && !shuffle && index === songsData.length - 1) {
                setplayingsong(false)
                return
            }

            setindex((currentIndex) => {
                if (shuffle) return getRandomNextIndex(currentIndex)
                return (currentIndex + 1) % songsData.length
            })
        }

        audio.addEventListener('ended', handleEnded)
        return () => {
            audio.removeEventListener('ended', handleEnded)
        }
    }, [audioRef, index, repeatMode, shuffle])

    function playsong() {
        setplayingsong(true)
        audioRef.current.play()
    }
    function pausesong() {
        setplayingsong(false)
        audioRef.current.pause()
    }
    function nextsong() {
        setindex((currentIndex) => {
            if (shuffle) return getRandomNextIndex(currentIndex)
            return (currentIndex + 1) % songsData.length
        })
    }
    function prevsong() {
        setindex((prev) => {
            if (prev === 0) {
                return songsData.length - 1
            } else {
                return prev - 1
            }
        })

    }

    function toggleshuffle() {
        setshuffle((enabled) => !enabled)
    }

    function cyclerepeatmode() {
        setrepeatMode((mode) => {
            if (mode === 'all') return 'one'
            if (mode === 'one') return 'off'
            return 'all'
        })
    }

    let value = {
        nextsong, audioRef, playsong, prevsong, pausesong, playingsong, setplayingsong,
        index, setindex, shuffle, toggleshuffle, repeatMode, cyclerepeatmode
    }
    return (
        <div>
            <datacontext.Provider value={value}>
                {children}
            </datacontext.Provider>
        </div>
    )
}

export default UserContext
